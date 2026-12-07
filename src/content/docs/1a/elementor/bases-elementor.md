---
title: Bases d'Elementor
description: Installer Elementor et son thème, découvrir l'interface, et organiser une page en conteneurs, colonnes et widgets.
objectifs:
- Installer le thème Hello Elementor et l'extension Elementor
- Organiser une page en conteneurs, colonnes et widgets
- Régler un élément avec les onglets Contenu, Style et Avancé
- Gérer les marges internes et externes, et se repérer avec le Navigateur
prerequis:
- '[Méthode de création de page](/cours/1a/wordpress/creation-page/) : créer et publier une page'
livrable: Une page sur un monument historique, URL reportée dans le tableur
sidebar:
  order: 1
---

Elementor est l'un des **page builders** les plus utilisés sur WordPress : il permet de composer visuellement une page par glisser-déposer, avec beaucoup plus de liberté de mise en page que l'éditeur natif (Gutenberg). Avant de construire vos propres pages, il faut comprendre comment il s'installe et comment son interface est organisée.

## 1. Un thème + une extension

Elementor fonctionne avec deux éléments complémentaires :

- un **thème** léger et neutre, qui ne vient pas interférer avec la mise en page (le plus courant : **Hello Elementor**)
- l'**extension (plugin) Elementor**, qui ajoute l'éditeur visuel et les widgets

:::note[Pourquoi un thème « vide » ?]
Un thème classique impose déjà ses propres styles (couleurs, espacements, typographies). Hello Elementor part d'une page blanche pour laisser Elementor gérer entièrement l'apparence du site.
:::

## 2. Installer le thème Hello Elementor

Rendez-vous dans **Apparence > Thèmes**, où WordPress propose une galerie de thèmes à installer.

![Galerie des thèmes disponibles dans Apparence > Thèmes](../../../../assets/s1/elementor/001-themes.png)

Recherchez et installez **Hello Elementor** :

![Thème Hello Elementor installé, avec sa page de démonstration](../../../../assets/s1/elementor/002-theme-hello.png)

## 3. Installer l'extension Elementor

Direction **Extensions > Ajouter**, la même logique que pour n'importe quelle extension WordPress.

![Accès au menu Extensions](../../../../assets/s1/elementor/003-menu-extensions.png)

Recherchez "Elementor" et installez **Elementor Website Builder** (l'extension officielle, à ne pas confondre avec les extensions tierces qui ajoutent des widgets ou modèles supplémentaires) :

![Résultats de recherche : Elementor Website Builder, et deux extensions complémentaires](../../../../assets/s1/elementor/004-extensions-elementor.png)

:::tip[Extensions complémentaires]
Une fois Elementor installé, vous verrez souvent apparaitre des suggestions d'extensions additionnelles (widgets, templates). Nous allons travailler avec :
- Ultimate Addons for Elementor
- Essential Addons
- et Royal Elementor Addons
Installez-les !
:::

## 4. Éditer une page avec Elementor

Une fois l'extension activée, un nouveau bouton apparait sur chaque page : **Modifier avec Elementor**.

![Bouton "Modifier avec Elementor" dans la barre d'outils de l'éditeur](../../../../assets/s1/elementor/005-creer-avec-elementor.png)

Ce bouton est également visible depuis l'éditeur classique de WordPress :

![Éditeur WordPress classique avec le bouton "Modifier avec Elementor" en haut à droite](../../../../assets/s1/elementor/006-editeur-classique.png)

Il bascule vers l'éditeur visuel d'Elementor, avec son panneau de widgets à gauche et la zone de composition à droite :

![Éditeur Elementor : panneau de widgets à gauche, zone de composition à droite](../../../../assets/s1/elementor/007-editeur-elementor.png)

:::caution[Un aller sans retour direct]
Une fois une page composée avec Elementor, il est déconseillé de revenir à l'éditeur classique : la mise en page ne serait pas correctement conservée.
:::

## 5. L'architecture d'une page : conteneurs, colonnes, widgets

Une page Elementor s'organise selon une hiérarchie à trois niveaux :

1. **Conteneur** : la structure de base, en disposition flexible (Flexbox)
2. **Colonne** (ou conteneur imbriqué) : une subdivision du conteneur, pour organiser le contenu côte à côte
3. **Widget** : l'élément de contenu proprement dit (titre, texte, image, bouton...)

Je vous conseille de toujours utiliser des conteneurs "Flexbox" : 
![Widget "Conteneur", en disposition flexbox](../../../../assets/s1/elementor/009-icone-flexbox.png)

Lorsque vous ajoutez un conteneur "Flexbox", Elementor propose de choisir sa structure (nombre et disposition des colonnes) :

![Fenêtre "Choisir votre structure" : dispositions en 1, 2, 3 colonnes ou plus, en ligne ou en grille](../../../../assets/s1/elementor/010-structure.png)

Chaque conteneur affiche une **poignée** au survol, permettant de le sélectionner, le dupliquer/glisser (⋮⋮) ou le supprimer (✕) :

![Poignée d'un conteneur : icônes ajouter (+), déplacer (⋮⋮) et supprimer (✕)](../../../../assets/s1/elementor/011-poignée-conteneurs.png)

Un clic sur cette poignée ouvre le panneau d'édition du conteneur, avec ses trois onglets **Mise en page / Style / Avancé** :

![Panneau "Modifier Conteneur" avec les onglets Mise en page, Style, Avancé](../../../../assets/s1/elementor/012-modif-conteneur.png)

De la même façon, chaque colonne dispose de sa propre poignée...

![Icône de sélection d'une colonne, en surbrillance rouge](../../../../assets/s1/elementor/013-icone-colonne.png)

... et de son propre panneau d'édition :

![Panneau "Modifier Colonne" avec les onglets Mise en page, Style, Avancé](../../../../assets/s1/elementor/014-modif-colonne.png)

:::note[Retenez cette logique à 3 niveaux]
Conteneur > Colonne > Widget. C'est la structure que vous manipulerez sur toutes vos pages : on commence toujours par poser la structure (conteneurs/colonnes) avant d'y glisser du contenu (widgets).
Pour faciliter l'intégration "responsive" (mobile), il est préférable de créer une zone avec 2 colonnes, puis d'en supprimer une pour créer une zone d'une seule colonne, mais avec des marges sur mobile.
:::

## 6. Personnaliser un widget : Contenu, Style, Avancé

Chaque widget déposé dans une colonne s'édite via un panneau à trois onglets, identique dans son principe à ceux des conteneurs et colonnes :

- **Contenu** : le texte, le lien, la taille, la balise HTML... (ici pour un widget Titre)

![Onglet Contenu d'un widget Titre : texte, lien, taille, balise HTML, alignement](../../../../assets/s1/elementor/015-modif-widget.png)

- **Style** : couleur, typographie, ombre...

![Onglet Style d'un widget Titre : couleur du texte, typographie, ombre](../../../../assets/s1/elementor/016-styles-widgets.png)

- **Avancé** : marges, arrière-plan, bordure, positionnement, réglages responsive...

![Onglet Avancé d'un widget : effets de mouvement, transformation, arrière-plan, bordure, masque, positionnement, responsive](../../../../assets/s1/elementor/017-widget-onglet-avancé.png)

:::tip[Le réflexe des 3 onglets]
Pour n'importe quel élément (conteneur, colonne ou widget), le contenu se règle dans **Contenu**, l'apparence dans **Style**, et tout le reste (espacements fins, effets, comportement responsive) dans **Avancé**.
:::

## 7. Le "box model" : marges internes et externes

Comme en CSS, chaque élément Elementor est entouré de marges qui contrôlent son espacement :

- la **marge interne** (padding) : l'espace entre le bord de l'élément et son contenu
- la **marge externe** (margin) : l'espace entre l'élément et ses voisins

![Schéma d'un conteneur mettant en évidence sa marge interne (padding) autour du contenu](../../../../assets/s1/elementor/018-box-model-html.png)

Ces marges se règlent dans l'onglet **Avancé**, avec un réglage indépendant possible pour chaque côté (haut, droite, bas, gauche) :

![Réglage de la marge interne : valeurs Haut/Droite/Bas/Gauche, avec l'icône de liaison pour appliquer la même valeur partout](../../../../assets/s1/elementor/019-marge-interne.png)

:::tip[L'icône de liaison (maillon)]
Cliquez sur le maillon à droite des 4 champs pour lier les valeurs entre elles : une seule saisie s'applique alors aux 4 côtés en même temps. Pratique pour un espacement uniforme.
:::

## 8. Se repérer dans sa page : le Navigateur

En bas du panneau de gauche, une série d'icônes donne accès à des outils transversaux, dont le **Navigateur** (icône empilée) :

![Barre d'icônes en bas du panneau : ajout de widget, réglages, navigateur](../../../../assets/s1/elementor/020-menu-aide-navigation.png)

Le Navigateur affiche l'arborescence complète de la page : conteneurs, colonnes et widgets imbriqués. Très utile pour sélectionner un élément sans avoir à le chercher visuellement, surtout sur une page complexe.

![Panneau Navigateur affichant l'arborescence : Conteneur > Conteneur > Titre / Éditeur de texte, et un second Conteneur vide](../../../../assets/s1/elementor/021-menu-contextuel.png)

## À retenir

:::note[L'essentiel]
- Elementor = un thème neutre (**Hello Elementor**) + une extension (**Elementor Website Builder**).
- Structure d'une page : **Conteneur > Colonne > Widget**. On pose la structure avant le contenu.
- Chaque élément se règle en 3 onglets : **Contenu, Style, Avancé**.
- La **marge interne** (padding) est à l'intérieur de l'élément, la **marge externe** (margin) à l'extérieur.
- Le **Navigateur** est votre meilleur allié pour se repérer dans une page complexe.
:::

:::caution[Les pièges]
- Installer une extension tierce au lieu d'**Elementor Website Builder**, l'extension officielle.
- Revenir à l'éditeur classique de WordPress sur une page composée avec Elementor : la mise en page est perdue.
- Laisser le maillon des marges verrouillé quand on veut des valeurs différentes selon les côtés.
:::

## Mise en pratique

**Créez une page sur un monument historique de votre choix.**

Ne vous préoccupez pas du haut de page (header), ni du pied de page (footer) : concentrez-vous uniquement sur le contenu.

L'objectif est de tester un maximum de possibilités offertes par Elementor. Variez les mises en page, au minimum :

- **5 sections** (conteneurs) différentes
- dont une avec une **image en arrière-plan**
- dont une en **pleine largeur**
- avec un **nombre de colonnes différent** à chaque fois (1, 2, 3 colonnes...)

Variez également les **widgets** utilisés, en testant par exemple :

- une **galerie** d'images
- un **carrousel**
- une **liste** (à puces ou à icônes)
- un **accordéon**
- une **boîte à image** (image box)

:::tip[Inspirez-vous du web]
Repérez des sites qui vous plaisent (musées, offices de tourisme, sites patrimoniaux...) et essayez de reproduire certaines de leurs mises en page avec les widgets à votre disposition.
:::

:::note[Livrable]
- Une page publiée sur un monument historique, avec au moins 5 sections et des widgets variés.
- **Dépôt** : l'adresse de la page, dans la colonne correspondante du tableur partagé (lien dans [Ressources & contact](/cours/1a/ressources/)).
:::
