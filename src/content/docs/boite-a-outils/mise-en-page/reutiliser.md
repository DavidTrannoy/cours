---
title: Réutiliser une mise en page
description: "Enregistrer une section ou une page comme modèle Elementor, et afficher un même bloc sur plusieurs pages avec UAE."
prerequis:
- "[Construire une page en lignes](/cours/boite-a-outils/mise-en-page/construire-une-page/) : section + conteneur"
- "[Variables & classes](/cours/boite-a-outils/mise-en-page/variables-classes/)"
sidebar:
  label: Modèles & blocs réutilisables
  order: 5
---

Vous avez réussi une section ou une page, et vous voulez vous en resservir ailleurs. Il y a deux façons de faire, et elles ne donnent pas le même résultat le jour où vous la modifiez.

## 1. Copie ou source unique ?

| | **Modèle Elementor** | **Bloc UAE** |
|---|---|---|
| **Ce que c'est** | Une **copie** de départ | Une **source unique**, affichée à plusieurs endroits |
| **Si je le modifie** | Les pages déjà créées **ne changent pas** | **Toutes les pages** changent |
| **Le contenu** | Différent à chaque fois | Identique partout |
| **Exemples** | Une page projet, une section « texte + image » | Un appel à l'action, un bandeau d'annonce, des coordonnées |

Pour choisir, posez-vous une question : **si je corrige une phrase, doit-elle changer partout ?** Si oui, il vous faut un bloc. Sinon, un modèle.

:::note[Et dans Elementor Pro ?]
La version **Pro** d'Elementor a sa propre source unique : les **composants**. Ils sont conçus pour les **éléments V4**, et n'acceptent d'ailleurs que ceux-là (pas de widgets classiques). On modifie le composant une fois, et il change partout où il est placé. On peut aussi autoriser certains contenus, comme un titre ou un bouton, à varier d'une page à l'autre.

Avec la version gratuite, utilisée dans ce cours, on passe par les blocs d'**UAE** (*Ultimate Addons for Elementor*).
:::

## 2. Enregistrer un modèle

Avant d'enregistrer, terminez le travail : **variables** et **classes** en place, adaptation au **mobile** faite. Chaque copie en profitera.

**Une section :**

1. Dans l'éditeur, faites un **clic droit** sur la section (ou sur son nom dans le panneau **Structure**).
2. Choisissez **Enregistrer comme modèle**.
3. Donnez-lui un **nom** clair (`section-texte-image`, pas `modele-2`).
4. Cochez **Modèles de site**, puis enregistrez. Les **Modèles Cloud**, eux, demandent un abonnement Elementor Pro.

**Une page entière :** ouvrez la petite flèche à côté du bouton **Publier**, puis choisissez **Enregistrer comme modèle**. La suite est identique.

## 3. Réutiliser un modèle

**Sur le même site :**

1. Ouvrez la page de destination avec Elementor.
2. Dans la zone vide en bas de la page, cliquez sur l'icône de **dossier** (**Ajouter un modèle**).
3. Ouvrez vos modèles enregistrés, puis cliquez sur **Insérer** à côté du bon modèle.
4. Remplacez les textes et les images.

**Sur un autre site :**

1. Dans l'administration WordPress, ouvrez la liste de vos **modèles enregistrés** (menu **Modèles** d'Elementor). Survolez le modèle et cliquez sur **Exporter un modèle** : vous obtenez un fichier `.json`.
2. Sur l'autre site, au même endroit, cliquez sur **Importer des modèles** et choisissez ce fichier.
3. Insérez le modèle dans une page. Si Elementor vous demande quels styles appliquer, choisissez **Adopter le style de ce site** pour suivre sa charte, ou **Conserver les styles du modèle** pour garder l'aspect d'origine.

:::tip[Un modèle est une copie, mais ses classes restent partagées]
Sur un même site, toutes les copies portent les mêmes **classes globales**. Si vous modifiez la classe `titre-section`, toutes les pages suivent. En revanche, un texte, une image ou un réglage fait dans **local** ne change que dans la copie où vous êtes.
:::

## 4. Un bloc en bas de toutes les pages

C'est le cas le plus courant : un **appel à l'action** affiché juste au-dessus du pied de page (« Un projet ? Parlons-en »). UAE a un type de modèle prévu pour cela.

1. Dans l'administration, menu **UAE**, cliquez sur **Créer un en-tête/pied de page**.
2. Donnez un titre au modèle (`Appel à l'action`).
3. Dans **Type de modèle**, choisissez **Avant le pied de page**.
4. Dans **Afficher sur**, choisissez **Tout le site**. Pour l'enlever d'une page (la page Contact, par exemple), utilisez **Ne pas afficher sur**.
5. **Publiez**, puis cliquez sur **Modifier avec Elementor** : construisez le bloc comme une ligne habituelle, avec vos variables et vos classes.

Le bloc s'affiche tout seul : il n'y a rien à insérer dans les pages.

## 5. Un bloc à l'endroit de votre choix

Pour afficher le même bloc **au milieu** de certaines pages, utilisez un **bloc personnalisé** d'UAE. Vous le créez une fois, puis vous le placez dans vos pages avec le widget **Bloc UAE**.

### Avant de commencer

Installez l'extension **[Styles des blocs UAE](/cours/boite-a-outils/mise-en-page/extension-styles-blocs-uae/)**, créée pour ce cours : le téléchargement et l'installation sont expliqués dans sa fiche. Elle ajoute le widget **Bloc UAE** à Elementor, et permet aux blocs de garder les styles de leurs **éléments V4** (Flexbox, Bloc Div, Titre V4…).

### Créer le bloc

1. Menu **UAE** > **Créer un en-tête/pied de page**.
2. Dans **Type de modèle**, choisissez **Bloc personnalisé**. Le réglage **Afficher sur** n'a pas d'effet ici : c'est vous qui placerez le bloc.
3. **Publiez**, puis cliquez sur **Modifier avec Elementor** pour construire le bloc, avec vos variables et vos classes, comme une ligne habituelle.

### L'afficher dans une page

1. Ouvrez la page avec Elementor. Si elle était déjà ouverte quand vous avez créé le bloc, rechargez-la.
2. Dans la recherche de widgets, tapez `bloc`, puis glissez le widget **Bloc UAE** à l'endroit voulu.
3. Dans **Bloc à afficher**, choisissez votre bloc dans la liste : il apparait aussitôt dans la page.
4. Publiez la page, puis recommencez sur chaque page concernée.

Pour modifier le bloc, cliquez sur **Modifier ce bloc** dans les réglages du widget, ou passez par le menu **UAE**. Une fois le bloc publié, toutes les pages qui l'affichent sont mises à jour.

Le bloc ne s'affiche pas, ou perd sa mise en forme ? Suivez les [vérifications de la fiche de l'extension](/cours/boite-a-outils/mise-en-page/extension-styles-blocs-uae/#7-un-problème-daffichage-).

:::note[Et le code court ?]
UAE donne aussi à chaque bloc un **code court** (*shortcode*), comme `[hfe_template id='123']`. Collez-le dans le widget **Code court** d'Elementor : le résultat est le même. Il sert surtout **en dehors d'Elementor**, par exemple dans un article écrit avec l'éditeur de WordPress.
:::

## 6. Quelle solution choisir ?

| Je veux… | Solution |
|---|---|
| Créer plusieurs pages projets sur la même structure | **Modèle** de page |
| Reprendre une section en changeant le texte et l'image | **Modèle** de section |
| Le même appel à l'action en bas de toutes les pages | Bloc UAE **Avant le pied de page** |
| Le même encart au milieu de quelques pages | **Bloc personnalisé** UAE + widget **Bloc UAE**, avec l'extension [Styles des blocs UAE](/cours/boite-a-outils/mise-en-page/extension-styles-blocs-uae/) |
| Le même en-tête et le même pied de page partout | [Modèles UAE En-tête et Pied de page](/cours/boite-a-outils/mise-en-page/en-tete-pied-menus/) |
| Le même style de bouton ou de titre partout | [Classe globale](/cours/boite-a-outils/mise-en-page/variables-classes/) |

## À retenir

:::note[L'essentiel]
- Un **modèle** Elementor est une **copie** : on le modifie ensuite librement, page par page.
- Un **bloc UAE** est une **source unique** : on le modifie une fois, il change partout.
- **Avant le pied de page** s'affiche tout seul, sans rien insérer dans les pages.
- Un **bloc personnalisé** se place avec le widget **Bloc UAE**, ajouté par l'extension **Styles des blocs UAE**.
:::

:::caution[Les pièges]
- Modifier le **bloc** en croyant ne changer que la page ouverte : il change **partout** où il est affiché.
- Modifier un modèle enregistré en pensant mettre à jour les pages déjà créées : elles ne changent pas.
- Enregistrer un modèle avant d'avoir réglé le mobile : il faudra corriger chaque copie.
- Oublier de remplacer un texte ou une image du modèle d'origine : relisez chaque page créée à partir d'un modèle.
- Oublier de **publier** le bloc : vous le voyez quand vous êtes connecté, mais pas vos visiteurs. Vérifiez toujours en **navigation privée**.
- Copier un code court ou un widget **Bloc UAE** d'un site à l'autre : le numéro du bloc n'est pas le même. Choisissez de nouveau le bloc sur l'autre site.
:::
