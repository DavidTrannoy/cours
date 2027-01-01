<?php
/**
 * Étape en cours de la séance projetée, partagée entre l'écran et la télécommande.
 *
 *   GET  → {"seance":"2a-comor/seance-1","etape":3,"fige":false,"v":12}
 *   POST (JSON) {"seance":"2a-comor/seance-1","etape":4} → nouvel état
 *   « fige » (facultatif) : écran figé par la télécommande ; absent, l'état précédent est conservé.
 *
 * « v » augmente à chaque changement. L'état est gardé dans etape.json, à côté de ce
 * fichier ; le script de déploiement ne le connait pas et n'y touche donc pas.
 * Le dossier projection/ est protégé par mot de passe (cPanel > Confidentialité des répertoires).
 */

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex');

$vide = ['seance' => '', 'etape' => 0, 'fige' => false, 'v' => 0];
$methode = $_SERVER['REQUEST_METHOD'] ?? 'GET';

if ('GET' !== $methode && 'POST' !== $methode) {
	http_response_code(405);
	exit('{"erreur":"methode"}');
}

$fichier = fopen(__DIR__ . '/etape.json', 'c+');

if (!$fichier) {
	http_response_code(500);
	exit('{"erreur":"stockage"}');
}

function lire_etat($fichier, array $vide): array
{
	rewind($fichier);
	$etat = json_decode((string) stream_get_contents($fichier), true);

	return is_array($etat) ? array_merge($vide, $etat) : $vide;
}

if ('POST' === $methode) {
	// JSON obligatoire : un autre site ne peut pas envoyer ce type de requête sans autorisation.
	if (0 !== stripos($_SERVER['CONTENT_TYPE'] ?? '', 'application/json')) {
		http_response_code(415);
		exit('{"erreur":"format"}');
	}

	$demande = json_decode((string) file_get_contents('php://input'), true);
	$seance = is_array($demande) ? ($demande['seance'] ?? null) : null;
	$etape = is_array($demande) ? ($demande['etape'] ?? null) : null;
	$fige = is_array($demande) ? ($demande['fige'] ?? null) : null;

	if (!is_string($seance) || !preg_match('#^[a-z0-9-]+/[a-z0-9-]+$#', $seance) || !is_int($etape) || $etape < 0 || $etape > 500 || (null !== $fige && !is_bool($fige))) {
		http_response_code(400);
		exit('{"erreur":"demande"}');
	}

	flock($fichier, LOCK_EX);
	$avant = lire_etat($fichier, $vide);
	// Changer de séance libère toujours l'écran.
	$fige = $fige ?? ($seance === $avant['seance'] && (bool) $avant['fige']);
	$etat = ['seance' => $seance, 'etape' => $etape, 'fige' => $fige, 'v' => (int) $avant['v'] + 1];
	ftruncate($fichier, 0);
	rewind($fichier);
	fwrite($fichier, json_encode($etat));
	fflush($fichier);
} else {
	flock($fichier, LOCK_SH);
	$etat = lire_etat($fichier, $vide);
}

flock($fichier, LOCK_UN);
fclose($fichier);

echo json_encode($etat);
