---
title: "Séance 6 · Créer le site du portfolio"
description: "Installer le site du portfolio sur votre nom de domaine, créer son arborescence, poser la charte, puis intégrer la page d'accueil à partir du wireframe."
objectifs:
- Installer et configurer un site WordPress propre pour son portfolio
- Créer les pages de son arborescence et le menu
- Traduire sa charte en variables et en classes
- Intégrer sa page d'accueil à partir de son wireframe
prerequis:
- "Votre charte et votre wireframe, déposés avant cette séance ([Séance 5](/cours/2a-comor/seance-5/))"
- "[Installation de WordPress](/cours/boite-a-outils/hebergement-infomaniak/installation-wordpress/)"
- "[Variables & classes](/cours/boite-a-outils/mise-en-page/variables-classes/)"
- "[En-tête, pied de page & menus](/cours/boite-a-outils/mise-en-page/en-tete-pied-menus/)"
livrable: "Adresse du portfolio dans le tableur en fin de séance ; page d'accueil intégrée avant la séance 7"
sidebar:
  label: "Séance 6 · Créer le site du portfolio"
  order: 6
---

Vous avez un brief, une charte et un wireframe : le plan est prêt. Aujourd'hui, vous construisez le site de votre portfolio et vous intégrez sa **page d'accueil**.

Tout ce que vous avez pratiqué sur la page monument sert ici : les variables et les classes, la construction en lignes, les espacements, l'en-tête et le pied de page avec UAE. La différence, c'est que ce site est **le vôtre**, et qu'il restera en ligne.

:::note[Deux semaines de vacances après cette séance]
La séance 7 n'a lieu qu'après les vacances. Profitez-en pour **terminer l'intégration de votre page d'accueil** : la séance 7, consacrée au responsive, part de cette page.
:::

## 1. Créer le site

Installez WordPress sur **votre nom de domaine** (`prenom-nom.fr`), en suivant la fiche [Installation de WordPress](/cours/boite-a-outils/hebergement-infomaniak/installation-wordpress/). C'est un **nouveau site**, distinct de celui de la page monument.

Puis, dès la première connexion :

1. **Thème** : installez et activez **Hello Elementor** (**Apparence > Thèmes > Ajouter un thème**).
2. **Extensions** : installez **Elementor** et **UAE** (*Ultimate Addons for Elementor*). Supprimez les extensions inutiles préinstallées.
3. **Nettoyage** : supprimez l'article *Bonjour tout le monde !* et la page d'exemple.
4. **Réglages > Général** : vérifiez le **titre du site** (votre prénom et votre nom) et le **slogan** (votre accroche, ou votre métier).
5. **Réglages > Permaliens** : choisissez **Titre de la publication**, pour avoir des adresses lisibles (`/a-propos/` plutôt que `/?p=12`).
6. **Réglages > Lecture** : cochez **Demander aux moteurs de recherche de ne pas indexer ce site**. Le site sera ouvert à l'indexation au moment du rendu, quand il sera terminé.

:::tip[N'installez que ce qui sert]
Chaque extension alourdit le site et doit être mise à jour. Ajoutez une extension de widgets (Essential Addons, Royal…) seulement le jour où votre wireframe en a besoin, et restez sur **deux extensions de widgets** si possible.
:::

## 2. Créer l'arborescence

Reprenez l'**arborescence** de votre brief, et créez **toutes les pages**, même vides : elles existeront dans le menu, et vous les remplirez aux séances suivantes.

1. **Pages > Ajouter** : créez chaque page avec son titre définitif (par exemple *Accueil*, *Projets*, *À propos*, *Contact*, *Mentions légales*).
2. **Réglages > Lecture** : dans **La page d'accueil affiche**, choisissez **Une page statique**, puis votre page *Accueil*.
3. **Apparence > Menus** : créez le **menu principal** avec vos pages, dans l'ordre de votre wireframe. Les **mentions légales** vont dans le pied de page, pas dans le menu principal.

## 3. Poser la charte

Avant de construire la moindre ligne, traduisez votre charte de la séance 5 en **variables** et en **classes** (voir [Variables & classes](/cours/boite-a-outils/mise-en-page/variables-classes/)).

1. Créez les **variables** : vos quatre couleurs (`couleur-principale`, `couleur-secondaire`, `couleur-accent`, `couleur-texte`) et vos polices (`police-titres`, `police-texte`), avec **exactement** les codes et les polices de votre charte.
2. Créez les **classes** dont vous aurez besoin partout : `section` (les marges internes), `conteneur` (1500 px maximum), `titre-section`, `texte`, `bouton-principal` avec son état **Hover**.
3. Si vous utilisez des widgets classiques (UAE, extensions), recréez vos couleurs et vos polices dans **Réglages du site > Couleurs globales** et **Typographie globale**, avec les mêmes valeurs.

:::caution[La charte, rien que la charte]
Si vous saisissez un code couleur à la main dans un widget, c'est qu'il manque une variable, ou que vous sortez de votre charte. Revenez à votre planche de la séance 5 : c'est elle qui fait foi.
:::

## 4. L'en-tête et le pied de page

Construisez-les avec UAE, et affichez-les sur **tout le site** (voir [En-tête, pied de page & menus](/cours/boite-a-outils/mise-en-page/en-tete-pied-menus/)).

| Zone | Ce qu'on y trouve |
|---|---|
| **En-tête** | Votre prénom et votre nom (dans la police des titres, en lien vers l'accueil), le menu principal, éventuellement un bouton *Me contacter* |
| **Pied de page** | Les liens vers vos réseaux professionnels (LinkedIn…), le lien vers les mentions légales, le © avec votre nom et l'année |

Cette fois, les liens du menu mènent à de **vraies pages**.

## 5. Intégrer la page d'accueil

Ouvrez votre **wireframe** à côté d'Elementor, et construisez la page d'accueil **ligne par ligne**, de haut en bas.

1. Chaque ligne du wireframe devient une **section** (classe `section`, avec son fond) et son **conteneur** (classe `conteneur`). Nommez-les dans le **Navigateur** d'Elementor comme dans votre wireframe : *Accroche*, *Projets*, *À propos*…
2. Votre **accroche** est le titre principal de la page : réglez sa balise sur **H1**. C'est le seul H1 de la page ; les titres de sections sont en H2.
3. Gardez les **mêmes espacements** que sur la page monument, et tenez-vous-y d'une ligne à l'autre.
4. Les **boutons** mènent aux vraies pages : *Voir mes projets* vers la page Projets, *Me contacter* vers la page Contact.
5. Utilisez les **vrais textes** de votre brief. Si une image n'est pas encore prête, placez une image provisoire de la bonne proportion, et notez-la pour la remplacer.

:::tip[Le wireframe guide, vous décidez]
En construisant, vous verrez peut-être qu'une ligne fonctionne mal. Vous pouvez l'ajuster : le wireframe est un plan, pas un contrat. Mais si vous changez l'**ordre** ou le **message** de la page, vérifiez qu'elle dit toujours clairement **qui vous êtes** et **ce que vous proposez**.
:::

## 6. Mise en pratique

Suivez les étapes dans l'ordre : créer et configurer le site, créer les pages et le menu, poser la charte, construire l'en-tête et le pied de page, puis intégrer la page d'accueil.

Vous ne terminerez probablement pas la page d'accueil pendant la séance : c'est prévu. Terminez-la **pendant les vacances**, avant la séance 7.

## À retenir

:::note[L'essentiel]
- Un site **propre** dès le départ : thème Hello Elementor, extensions utiles uniquement, permaliens lisibles, site non indexé pendant la construction.
- **Toutes les pages** de l'arborescence sont créées tout de suite, et le menu mène à de vraies pages.
- La charte est posée **avant** la construction : variables, puis classes.
- La page d'accueil suit le **wireframe**, ligne par ligne, avec un seul **H1** : votre accroche.
:::

:::caution[Les pièges]
- Installer le portfolio sur le site de la page monument.
- Construire la page avant d'avoir créé les variables et les classes.
- Changer de couleurs ou de polices en cours de route, sans revenir à la charte.
- Oublier de cocher la case de non-indexation : Google indexe un site à moitié construit.
- Laisser *Bonjour tout le monde !* et la page d'exemple en ligne.
- Des espacements différents d'une ligne à l'autre.
:::

## Objectifs à la fin de la séance

- [ ] Le site est installé sur mon nom de domaine, avec Hello Elementor, Elementor et UAE.
- [ ] Les permaliens sont réglés, et le site est non indexé.
- [ ] Toutes les pages de mon arborescence existent, la page d'accueil est définie, et le menu fonctionne.
- [ ] Les variables et les classes reprennent exactement ma charte.
- [ ] L'en-tête et le pied de page sont en place sur tout le site.
- [ ] Les premières lignes de ma page d'accueil sont intégrées.

:::note[Livrable]
- **En fin de séance** : l'**adresse de votre portfolio**, dans la colonne correspondante du tableur de suivi (lien dans [Ressources & contact](/cours/2a-comor/ressources/)).
- **Avant la séance 7** : la **page d'accueil** intégrée, conforme à votre wireframe et à votre charte.
:::
