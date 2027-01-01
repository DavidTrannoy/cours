import { getCollection, type CollectionEntry } from 'astro:content';
import { COMMUN, SEMESTRES } from './cours';

export interface Diapo {
	/** HTML de la diapositive, sans les notes. */
	html: string;
	/** Notes de l'enseignant (HTML), vides si absentes. */
	notes: string;
	/** Premier titre de la diapositive, en texte brut (pour la télécommande). */
	titre: string;
}

export interface Seance {
	/** Identifiant, aussi utilisé dans l'adresse : « 2a-comor/seance-1 ». */
	id: string;
	title: string;
	cours: string;
	page?: string;
	duree: number;
	diapos: Diapo[];
}

const texte = (html: string) =>
	html
		.replace(/<[^>]+>/g, '')
		.replace(/&#x27;|&#39;/g, "'")
		.replace(/&quot;/g, '"')
		.replace(/&amp;/g, '&')
		.replace(/\s+/g, ' ')
		.trim();

/** Espaces insécables de la typographie française, dans le texte seulement (pas dans les balises). */
const insecables = (html: string) =>
	html.replace(/>([^<]+)</g, (_, txt: string) =>
		'>' + txt.replace(/ ([?!:;»])/g, '\u00a0$1').replace(/« /g, '«\u00a0') + '<',
	);

/** Découpe le HTML d'une séance en diapositives : une ligne « --- » (<hr>) les sépare. */
function decouper(entree: CollectionEntry<'projection'>): Diapo[] {
	const html = entree.rendered?.html ?? '';

	return html
		.split(/<hr\s*\/?>/)
		.map((morceau) => {
			const notes = [...morceau.matchAll(/<aside class="notes">([\s\S]*?)<\/aside>/g)]
				.map((m) => m[1].trim())
				.join('\n');
			const contenu = insecables(morceau).replace(/<aside class="notes">[\s\S]*?<\/aside>/g, '').trim();
			const titre = texte(contenu.match(/<h[12][^>]*>([\s\S]*?)<\/h[12]>/)?.[1] ?? '');

			return { html: contenu, notes, titre };
		})
		.filter((diapo) => diapo.html !== '');
}

/** Toutes les séances projetables, dans l'ordre des cours puis des numéros de séance. */
export async function seances(): Promise<Seance[]> {
	const entrees = await getCollection('projection');

	return entrees
		.map((entree) => ({
			id: entree.id,
			title: entree.data.title,
			cours: entree.data.cours,
			page: entree.data.page,
			duree: entree.data.duree,
			diapos: decouper(entree),
		}))
		.sort((a, b) => a.id.localeCompare(b.id, 'fr', { numeric: true }));
}

/** Groupes du menu : un par semestre (même vide), puis le préambule tout en bas. */
export function groupes(liste: Seance[]) {
	return [...SEMESTRES, COMMUN].map(({ dossier, label }) => ({
		label,
		commun: dossier === COMMUN.dossier,
		seances: liste.filter((s) => s.id.startsWith(`${dossier}/`)),
	}));
}
