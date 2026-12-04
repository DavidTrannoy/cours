# Web · BUT Info-Com — supports de cours

Site des supports de cours web (WordPress, Elementor, SEO, projets) du BUT Information-Communication,
IUT Besançon-Vesoul-Dole. Construit avec [Astro](https://astro.build) + [Starlight](https://starlight.astro.build).

En ligne : https://umlp.trannoy.fr/cours/

## Démarrer en local

```bash
npm install      # une seule fois
npm run dev      # aperçu en direct sur http://localhost:4321
npm run build    # génère le site final dans dist/
```

## Où sont les contenus ?

```
src/content/docs/
├── index.mdx              Accueil
├── 1a/                    1A · WordPress & Elementor
├── 2a-portfolio/          2A · Portfolio pro
├── 2a-projet-tutore/      2A · Projet tutoré
├── boite-a-outils/        Fiches communes
└── ressources.md
src/assets/                Images (optimisées automatiquement en WebP)
```

## Ajouter une page

1. Créer un fichier `.md` dans le bon dossier, par ex. `src/content/docs/1a/wordpress/menus.md`.
2. Commencer par l'en-tête :

   ```yaml
   ---
   title: Créer un menu
   sidebar:
     order: 5          # position dans le menu (facultatif)
   ---
   ```

3. Écrire le contenu en Markdown. La page apparaît automatiquement dans le menu.
   Les liens vers d'autres pages commencent par `/cours/`, par ex. `[Les pages](/cours/1a/wordpress/pages/)`
   (un lien cassé fait échouer `npm run build`).

### Bloc pédagogique (facultatif)

Ajouter un ou plusieurs de ces champs dans l'en-tête pour afficher le bloc sous le titre :

```yaml
objectifs:
  - Créer une page avec l'éditeur de blocs
duree: 2 séances
prerequis:
  - "[Les pages](/cours/1a/wordpress/pages/)"
livrable: Une page publiée, URL dans le tableur
echeance: 2026-10-18
```

### Encadrés

```md
:::tip[Titre facultatif]
Contenu de l'encadré.
:::
```

Types : `note`, `tip`, `caution`, `danger`.

### Nouveau dossier dans le menu

Créer le dossier, puis un fichier `_meta.yml` pour son libellé et sa position :

```yaml
label: Découvrir WordPress
order: 2
```

## Charte graphique

Couleurs et typographies de la charte IUT BVD (oct. 2026) dans `src/styles/theme.css`.
Police de titre **Lovelo Black** : déposer `Lovelo-Black.woff2` dans `public/fonts/`
(téléchargement gratuit sur fontfabric.com) ; en attendant, les titres utilisent Poppins.

## Mettre en ligne (o2switch)

Une seule fois : copier `.env.example` en `.env` et y renseigner l'accès FTP du sous-domaine
(compte FTP créé dans cPanel, limité au dossier de `umlp.trannoy.fr`). Ce fichier n'est jamais commité.

```bash
npm run deploy:simulation   # liste ce qui serait envoyé / supprimé, sans rien toucher
npm run deploy              # construit le site et envoie uniquement les fichiers modifiés
```

Le script ne supprime que des fichiers qu'il a lui-même envoyés : les autres dossiers du
serveur (par ex. l'ancien `/s1-wordpress/`) ne sont jamais touchés.

Routine habituelle après une modification :

```bash
git add -A && git commit -m "Ajoute la page …" && git push
npm run deploy
```
