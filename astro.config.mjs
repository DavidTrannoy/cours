// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightAutoSidebar from 'starlight-auto-sidebar';
import starlightLinksValidator from 'starlight-links-validator';
import rehypeExternalLinks from 'rehype-external-links';

// https://astro.build/config
export default defineConfig({
	site: 'https://umlp.trannoy.fr',
	base: '/cours',
	trailingSlash: 'always',
	markdown: {
		// Les liens externes s'ouvrent dans un nouvel onglet (comme l'ancien plugin MkDocs open-in-new-tab).
		rehypePlugins: [[rehypeExternalLinks, { target: '_blank', rel: ['noopener'] }]],
	},
	integrations: [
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
					label: '1A · WordPress & Elementor',
					collapsed: true,
					items: [{ autogenerate: { directory: '1a' } }],
				},
				{
					label: '2A · S3 PUB',
					collapsed: true,
					items: [{ autogenerate: { directory: '2a-portfolio' } }],
				},
				{
					label: '2A · S4 COMOR',
					collapsed: true,
					items: [{ autogenerate: { directory: '2a-comor' } }],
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
