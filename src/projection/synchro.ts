/**
 * Synchronisation avec le serveur : l'étape en cours est stockée par projection/etape.php.
 * Chaque navigateur (écran projeté, télécommande) la lit toutes les 700 ms et suit.
 * Le numéro de version « v » augmente à chaque changement : une réponse plus ancienne
 * que la dernière connue est ignorée, pour éviter les retours en arrière.
 */

export interface Etat {
	seance: string;
	etape: number;
	/** Écran figé par la télécommande. */
	fige?: boolean;
	v: number;
}

export const INTERVALLE = 700;

export function creerSynchro(api: string, surEtat: (etat: Etat) => void, surConnexion: (ok: boolean) => void) {
	let versionConnue = -1;

	const accepter = (etat: Etat) => {
		surConnexion(true);
		if (etat.v > versionConnue) {
			versionConnue = etat.v;
			surEtat(etat);
		}
	};

	async function lire(): Promise<Etat> {
		const reponse = await fetch(`${api}?t=${Date.now()}`, { cache: 'no-store' });
		if (!reponse.ok) throw new Error(String(reponse.status));
		return reponse.json();
	}

	/** « fige » absent : le serveur garde l'état figé précédent. */
	async function ecrire(seance: string, etape: number, fige?: boolean): Promise<void> {
		try {
			const reponse = await fetch(api, {
				method: 'POST',
				cache: 'no-store',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(fige === undefined ? { seance, etape } : { seance, etape, fige }),
			});
			if (!reponse.ok) throw new Error(String(reponse.status));
			const etat: Etat = await reponse.json();
			// Notre propre changement : on le mémorise sans le rejouer.
			versionConnue = Math.max(versionConnue, etat.v);
			surConnexion(true);
		} catch {
			surConnexion(false);
		}
	}

	async function boucle() {
		try {
			accepter(await lire());
		} catch {
			surConnexion(false);
		} finally {
			setTimeout(boucle, INTERVALLE);
		}
	}

	return { lire, ecrire, accepter, demarrer: boucle };
}
