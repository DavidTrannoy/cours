// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightAutoSidebar from 'starlight-auto-sidebar';
import starlightLinksValidator from 'starlight-links-validator';
import rehypeExternalLinks from 'rehype-external-links';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
	site: 'https://umlp.trannoy.fr',
	base: '/cours',
	trailingSlash: 'always',
	redirects: {
		// Ancienne page commune aux séances 7 et 8 de COMOR.
		'/2a-comor/seance-7-8': '/cours/2a-comor/seance-8/',
	},
	markdown: {
		// Les liens externes s'ouvrent dans un nouvel onglet (comme l'ancien plugin MkDocs open-in-new-tab).
		rehypePlugins: [[rehypeExternalLinks, { target: '_blank', rel: ['noopener'] }]],
	},
	integrations: [
		// Plan du site déclaré ici (Starlight n'ajoute alors pas le sien) pour en exclure la projection.
		sitemap({ filter: (page) => !page.includes('/projection/') }),
		starlight({
			title: 'Web · BUT Info-Com',
			description:
				'Supports de cours web (WordPress, Elementor, SEO, projets) pour le BUT Information-Communication — IUT Besançon-Vesoul-Dole.',
			// Site en français uniquement : la locale « root » évite le préfixe /fr/ dans les URL.
			defaultLocale: 'root',
			locales: { root: { label: 'Français', lang: 'fr' } },
			logo: {
				light: './src/assets/logos/logo-iut-infocom.png',
				dark: './src/assets/logos/logo-iut-infocom-blanc.png',
				alt: 'Université Marie & Louis Pasteur · IUT Besançon-Vesoul-Dole · Info-Com',
				replacesTitle: true,
			},
			favicon: '/favicon.png',
			head: [
				{ tag: 'link', attrs: { rel: 'apple-touch-icon', href: '/cours/apple-touch-icon.png' } },
				{ tag: 'meta', attrs: { name: 'theme-color', content: '#c5254a' } },
			],
			customCss: [
				'@fontsource/poppins/300.css',
				'@fontsource/poppins/400.css',
				'@fontsource/poppins/400-italic.css',
				'@fontsource/poppins/500.css',
				'@fontsource/poppins/600.css',
				'@fontsource/poppins/700.css',
				'@fontsource/poppins/800.css',
				'./src/styles/theme.css',
			],
			components: {
				// Menu : barre latérale fixe au-delà de 1500 px, tiroir (offcanvas) en dessous.
				PageFrame: './src/components/PageFrame.astro',
				// Bandeau de la page d'accueil.
				Hero: './src/components/Hero.astro',
				MobileMenuToggle: './src/components/MobileMenuToggle.astro',
				// Logo complet sur grand écran, logo Info-Com seul sur mobile.
				SiteTitle: './src/components/SiteTitle.astro',
				// Titre de page + bloc pédagogique facultatif (objectifs, durée, livrable…).
				PageTitle: './src/components/PageTitle.astro',
				// Pied de page + checklists cochables (état mémorisé dans le navigateur).
				Footer: './src/components/Footer.astro',
			},
			// Menu présent aussi sur l'accueil et la 404 (voir src/routeData.ts).
			routeMiddleware: './src/routeData.ts',
			// Libellés et ordre des sous-dossiers du menu : fichiers _meta.yml dans chaque dossier.
			plugins: [
				starlightAutoSidebar(),
				// Vérifie tous les liens internes au build : un lien cassé fait échouer la construction.
				starlightLinksValidator({ errorOnLocalLinks: false }),
			],
			lastUpdated: true,
			sidebar: [
				{
					label: '1A · S1 PUB',
					collapsed: true,
					items: [{ autogenerate: { directory: '1a' } }],
				},
				{
					label: '1A · S2 PUB',
					collapsed: true,
					// Liste manuelle : deux sous-menus. Toute nouvelle page de ce cours est à ajouter ici.
					items: [
						'1a-s2',
						{
							label: 'Conception',
							items: ['1a-s2/seance-1', '1a-s2/seance-2', '1a-s2/seance-3'],
						},
						{
							label: 'Réalisation',
							items: [
								'1a-s2/seance-5',
								'1a-s2/seance-6',
								'1a-s2/seance-7',
								'1a-s2/seance-8',
								'1a-s2/seance-9',
								'1a-s2/seance-10',
								'1a-s2/seance-11',
							],
						},
						'1a-s2/ressources',
					],
				},
				{
					label: '2A · S3 PUB',
					collapsed: true,
					items: [{ autogenerate: { directory: '2a-portfolio' } }],
				},
				{
					label: '2A · S4 COMOR',
					collapsed: true,
					// Liste manuelle : deux sous-menus, sans changer les adresses des pages.
					// Toute nouvelle page de ce cours est à ajouter ici.
					items: [
						'2a-comor',
						'2a-comor/seance-1',
						{
							label: 'Exercice · Page monument',
							items: ['2a-comor/seance-2', '2a-comor/seance-3', '2a-comor/seance-4'],
						},
						{
							label: 'Projet · Portfolio',
							items: [
								'2a-comor/seance-5',
								'2a-comor/seance-6',
								'2a-comor/seance-7',
								'2a-comor/seance-8',
								'2a-comor/seance-9',
							],
						},
						'2a-comor/ressources',
					],
				},
				{
					label: '2A · Projet tutoré',
					collapsed: true,
					items: [{ autogenerate: { directory: '2a-projet-tutore' } }],
				},
				{
					label: 'Boîte à outils',
					collapsed: true,
					items: [{ autogenerate: { directory: 'boite-a-outils' } }],
				},
			],
		}),
	],
});
