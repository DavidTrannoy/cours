/**
 * Déploiement du site sur o2switch (FTPS).
 *
 *   npm run deploy              construit le site puis envoie les fichiers modifiés
 *   npm run deploy -- --dry-run affiche ce qui serait envoyé / supprimé, sans rien toucher
 *
 * Identifiants : fichier .env à la racine du projet (voir .env.example), jamais commité.
 *
 * Fonctionnement : un manifeste (.deploy-manifest.json) est conservé sur le serveur avec
 * l'empreinte de chaque fichier envoyé. À chaque déploiement, seuls les fichiers nouveaux
 * ou modifiés sont envoyés, et seuls les fichiers que CE script avait envoyés et qui
 * n'existent plus sont supprimés. Tout autre fichier du serveur (ex. /s1-wordpress/)
 * n'est jamais touché.
 */
import { Client } from 'basic-ftp';
import { createHash } from 'node:crypto';
import { getCACertificates, setDefaultCACertificates } from 'node:tls';
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { Readable, Writable } from 'node:stream';
import { join, relative, sep, posix } from 'node:path';

const DRY_RUN = process.argv.includes('--dry-run');
const DIST = 'dist';
const MANIFEST = '.deploy-manifest.json';

if (!existsSync('.env')) {
	console.error('✗ Fichier .env introuvable : copiez .env.example en .env et renseignez vos accès FTP.');
	process.exit(1);
}
process.loadEnvFile('.env');
const { FTP_HOST, FTP_USER, FTP_PASSWORD, FTP_REMOTE_DIR = '/', FTP_PORT = '21' } = process.env;
if (!FTP_HOST || !FTP_USER || !FTP_PASSWORD) {
	console.error('✗ FTP_HOST, FTP_USER et FTP_PASSWORD doivent être renseignés dans .env');
	process.exit(1);
}
if (!existsSync(join(DIST, 'index.html'))) {
	console.error('✗ Dossier dist/ absent : lancez d\'abord « npm run build ».');
	process.exit(1);
}

/** Liste récursive des fichiers de dist/ avec leur empreinte SHA-1. */
function scan(dir) {
	const out = {};
	for (const name of readdirSync(dir)) {
		const full = join(dir, name);
		if (statSync(full).isDirectory()) Object.assign(out, scan(full));
		else out[relative(DIST, full).split(sep).join('/')] = createHash('sha1').update(readFileSync(full)).digest('hex');
	}
	return out;
}

// Le serveur FTP d'o2switch n'envoie pas les certificats intermédiaires Let's Encrypt.
// On les ajoute aux autorités connues de Node : YR1 et « Root YR » signée par ISRG Root X1
// (téléchargés depuis yr1.i.lencr.org et letsencrypt.org/certificates). La chaîne est ainsi
// vérifiée jusqu'à ISRG Root X1, sur le canal de commande comme sur celui de données.
setDefaultCACertificates([
	...getCACertificates('default'),
	...readFileSync(new URL('./certs/lets-encrypt-chain.pem', import.meta.url), 'utf8').split(/(?=-----BEGIN)/),
]);

const local = scan(DIST);
const client = new Client(30_000);
let root = '/';

/** (Re)connexion au serveur, positionnée dans le dossier du site. */
async function connect() {
	client.close();
	await client.access({
		host: FTP_HOST,
		port: Number(FTP_PORT),
		user: FTP_USER,
		password: FTP_PASSWORD,
		secure: true, // FTPS (TLS explicite), vérification complète du certificat
	});
	await client.ensureDir(FTP_REMOTE_DIR);
	root = await client.pwd();
}

/** Exécute une opération FTP ; si la connexion est coupée, se reconnecte et réessaie (3 essais). */
async function retry(action) {
	for (let attempt = 1; ; attempt++) {
		try {
			return await action();
		} catch (err) {
			if (attempt >= 3) throw err;
			await new Promise((r) => setTimeout(r, 2000 * attempt));
			await connect();
		}
	}
}

try {
	await connect();

	// Manifeste du déploiement précédent (absent au premier envoi).
	let remote = {};
	const hasManifest = (await client.list()).some((f) => f.name === MANIFEST);
	if (hasManifest) {
		const chunks = [];
		await retry(async () => {
			chunks.length = 0;
			await client.cd(root);
			await client.downloadTo(new Writable({ write(c, _e, cb) { chunks.push(c); cb(); } }), MANIFEST);
		});
		remote = JSON.parse(Buffer.concat(chunks).toString('utf8'));
	} else {
		console.log('ℹ Aucun manifeste distant : premier déploiement, tous les fichiers seront envoyés.');
	}

	const toUpload = Object.keys(local).filter((f) => local[f] !== remote[f]);
	const toDelete = Object.keys(remote).filter((f) => !(f in local));

	console.log(`→ ${toUpload.length} fichier(s) à envoyer, ${toDelete.length} à supprimer, ${Object.keys(local).length - toUpload.length} inchangé(s).`);
	if (DRY_RUN) {
		toUpload.forEach((f) => console.log('  + ' + f));
		toDelete.forEach((f) => console.log('  - ' + f));
		console.log('(simulation : rien n\'a été modifié sur le serveur)');
	} else {
		// .htaccess en dernier : les nouvelles règles ne s'appliquent qu'une fois les fichiers en place.
		toUpload.sort((a, b) => (a === '.htaccess') - (b === '.htaccess'));
		let i = 0;
		for (const file of toUpload) {
			const dir = posix.dirname(file);
			await retry(async () => {
				await client.cd(root);
				if (dir !== '.') await client.ensureDir(dir);
				await client.uploadFrom(join(DIST, file), posix.basename(file));
			});
			process.stdout.write(`\r  envoi ${++i}/${toUpload.length}`);
		}
		if (toUpload.length) process.stdout.write('\n');
		await retry(() => client.cd(root));
		for (const file of toDelete) {
			try {
				await client.remove(file);
			} catch {
				/* déjà absent */
			}
		}
		await retry(async () => {
			await client.cd(root);
			await client.uploadFrom(Readable.from([JSON.stringify(local)]), MANIFEST);
		});
		console.log('✓ Déploiement terminé : https://umlp.trannoy.fr/cours/');
	}
} catch (err) {
	console.error('✗ Échec du déploiement :', err.message);
	process.exitCode = 1;
} finally {
	client.close();
}
