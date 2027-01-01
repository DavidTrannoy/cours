import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { docsLoader, i18nLoader } from '@astrojs/starlight/loaders';
import { docsSchema, i18nSchema } from '@astrojs/starlight/schema';
import { autoSidebarLoader } from 'starlight-auto-sidebar/loader';
import { autoSidebarSchema } from 'starlight-auto-sidebar/schema';

/**
 * Champs pédagogiques facultatifs, à renseigner dans l'en-tête (frontmatter) d'une page.
 * Le bloc ne s'affiche sous le titre que si au moins un champ est rempli.
 *
 *   objectifs:            # liste de ce que l'étudiant saura faire
 *     - Créer une page avec l'éditeur de blocs
 *   duree: 2 × 1 h 30     # texte libre
 *   prerequis:            # liste, peut contenir des liens Markdown
 *     - "[Les pages](/1a/wordpress/pages/)"
 *   livrable: Maquette haute-fidélité de la page d'accueil
 *   echeance: 2026-10-18  # date au format AAAA-MM-JJ
 */
export const collections = {
	i18n: defineCollection({ loader: i18nLoader(), schema: i18nSchema() }),
	// Fichiers _meta.yml : libellé, ordre, repli des dossiers dans le menu.
	autoSidebar: defineCollection({ loader: autoSidebarLoader(), schema: autoSidebarSchema() }),
	docs: defineCollection({
		loader: docsLoader(),
		schema: docsSchema({
			extend: z.object({
				objectifs: z.array(z.string()).optional(),
				duree: z.string().optional(),
				prerequis: z.array(z.string()).optional(),
				livrable: z.string().optional(),
				echeance: z.coerce.date().optional(),
			}),
		}),
	}),
	/**
	 * Versions projetables des séances (src/content/projection/<cours>/<seance>.md),
	 * servies sous /cours/projection/… et protégées par mot de passe sur le serveur.
	 * <cours> est le dossier du cours dans docs (liste dans src/projection/cours.ts) ;
	 * le préambule commun est dans src/content/projection/commun/.
	 * Une ligne « --- » sépare deux diapositives ; les notes de l'enseignant vont dans
	 * <aside class="notes"> … </aside> (lignes vides autour du contenu).
	 */
	projection: defineCollection({
		loader: glob({ pattern: '**/*.md', base: './src/content/projection' }),
		schema: z.object({
			title: z.string(),
			cours: z.string(),
			// Page de la séance, affichée sur la dernière diapositive (facultative).
			page: z.string().optional(),
			// Durée visée de l'explication, en minutes (chronomètre de la télécommande).
			duree: z.number().default(15),
		}),
	}),
};
