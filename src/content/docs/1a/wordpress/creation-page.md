---
title: Méthode de création de page avec WordPress
description: Composer une page avec l'éditeur de blocs de WordPress (Gutenberg), la publier et la relier aux autres pages.
objectifs:
- Créer une page et choisir entre composition et page vierge
- Structurer une page en colonnes avec des blocs
- Personnaliser l'apparence d'un bloc (couleurs, typographie, largeur)
- Publier une page, définir sa page parente et créer des liens internes
duree: 2 séances
prerequis:
- '[Les pages](/cours/1a/wordpress/pages/) : différence page / article'
livrable: Une page + deux sous-pages publiées, URL reportée dans le tableur
sidebar:
  label: Méthode de création de page
  order: 4
---

Avant de passer à Elementor, il est utile de savoir composer une page avec l'**éditeur natif de WordPress** (l'éditeur de blocs, aussi appelé Gutenberg). C'est la base commune à toute page WordPress, que vous utilisiez un page builder ou non.

## 1. Créer une nouvelle page

Deux chemins possibles : depuis le menu latéral **Pages > Ajouter**, ou via le raccourci **+ Créer > Page** accessible depuis n'importe quel écran de l'administration.

| Menu **Pages > Ajouter** | Raccourci **+ Créer > Page** |
| --- | --- |
| ![Menu Pages > Ajouter](../../../../assets/s1/creation-pages/page-001.png) | ![Raccourci de création rapide](../../../../assets/s1/creation-pages/page-002.png) |

:::caution[Attendez !]
C'est le survol qui fait apparaitre le sous-menu : si vous cliquez directement sur **+ Créer**, vous allez créer un article, et non une page.
:::

## 2. Partir d'une composition, ou d'une page vierge

WordPress propose des **compositions** (patterns) prêtes à l'emploi pour démarrer plus vite.

![Choix d'une composition de départ](../../../../assets/s1/creation-pages/page-003.png)

Fermez cette fenêtre pour composer entièrement à la main.

## 3. Ajouter des blocs

Tout, dans l'éditeur, est un **bloc** : un paragraphe, une image, un titre, des colonnes, etc.

La méthode, dans l'ordre :

1. **créer les colonnes** ;
2. insérer les blocs dans les colonnes ;
3. régler l'espacement et l'alignement des zones et des blocs ;
4. styler les zones et les blocs.

Cliquez sur `+` pour ouvrir le sélecteur de blocs :

![Ajout de bloc](../../../../assets/s1/creation-pages/page-003-2.png)

Utilisez la recherche pour aller plus vite :

![Recherche de blocs (ici "colonnes")](../../../../assets/s1/creation-pages/page-004.png)
![Variantes de mise en colonnes](../../../../assets/s1/creation-pages/page-005.png)

Exemple d'ajout de 2 colonnes (50/50) :

![Deux colonnes 50/50 ajoutées à la page](../../../../assets/s1/creation-pages/page-007.png)

Au clic sur le `+` d'une colonne, WordPress vous propose d'y ajouter des blocs :

![Ajout d'un bloc dans une colonne](../../../../assets/s1/creation-pages/page-008.png)

Si vous ajoutez un titre, vous pouvez le saisir puis le régler avec les options affichées au-dessus :

![Un titre saisi et sa barre d'options](../../../../assets/s1/creation-pages/page-006.png)

Les blocs sont classés par catégories : Texte, Média, Design…

![Blocs de type Texte](../../../../assets/s1/creation-pages/page-010.png)
![Blocs de type Média](../../../../assets/s1/creation-pages/page-011.png)
![Blocs de type Design](../../../../assets/s1/creation-pages/page-012.png)

## 4. Manipuler et organiser les blocs

Chaque bloc sélectionné affiche sa propre barre d'outils : déplacer, transformer, changer sa largeur d'affichage… Exemple pour un bloc « Titre » :

![Titre de niveau 2 sélectionné, avec sa barre d'outils](../../../../assets/s1/creation-pages/page-013.png)

:::tip[La largeur d'affichage d'un bloc]
Pour les blocs image ou colonnes notamment, vous pouvez choisir leur largeur : **Aucun** (largeur du texte), **Grande largeur**, ou **Pleine largeur** (bord à bord). Privilégiez **Grande largeur**.
:::

![Options de largeur d'un bloc](../../../../assets/s1/creation-pages/page-018.png)

:::tip[La vue en liste, votre meilleure alliée]
Le bouton **Vue en liste** (ou **Structure**), à droite dans la capture ci-dessous, affiche l'arborescence complète de vos blocs. Très utile dès que la page se complexifie (colonnes imbriquées, groupes…), pour sélectionner ou réorganiser un bloc sans le chercher dans la page.
:::

![Vue en liste / structure des blocs de la page](../../../../assets/s1/creation-pages/page-020.png)

## 5. Personnaliser l'apparence d'un bloc

Le panneau latéral droit (onglet **Bloc**) permet, pour un bloc « Titre », d'ajuster la couleur (texte, arrière-plan, lien) et la typographie (taille) du bloc sélectionné.

![Réglages de couleur et typographie d'un bloc](../../../../assets/s1/creation-pages/page-021.png)

Les options proposées varient selon le type de bloc sélectionné.

## 6. Publier et configurer la page

Une fois votre contenu prêt, cliquez sur **Publier** (en haut à droite).

![Bouton Publier](../../../../assets/s1/creation-pages/page-exo-04.png)

Une confirmation s'affiche avec l'adresse de la page dans la zone de droite : vous pouvez **Voir la page**, ou **Copier** son adresse pour la partager ou la coller dans le tableur.

![Confirmation de publication avec l'adresse de la page](../../../../assets/s1/creation-pages/page-exo-05.png)

Dans le panneau **Page > Attributs de page**, vous pouvez définir une **page parente** (pour créer une hiérarchie, voir [Les pages](/cours/1a/wordpress/pages/)) et un **ordre** d'affichage dans le menu.

![Attributs de page : page parente et ordre](../../../../assets/s1/creation-pages/page-exo-07.png)

## 7. Lier une page à une autre

Pour créer un lien vers une autre page de votre site (par exemple un bouton « Plus d'infos »), sélectionnez le texte ou le bouton, cliquez sur l'icône lien (le maillon, à gauche du **B**), puis recherchez directement le nom de la page cible.

![Recherche d'une page existante pour créer un lien interne](../../../../assets/s1/creation-pages/page-exo-08.png)

## À retenir

:::note[L'essentiel]
- Une page se crée par **Pages > Ajouter**, ou en survolant **+ Créer** puis **Page**.
- Tout est **bloc** : on pose d'abord les **colonnes**, puis les blocs dedans, puis les espacements, puis le style.
- La **vue en liste** permet de retrouver et de déplacer n'importe quel bloc.
- La **page parente** se règle dans **Attributs de page** : c'est elle qui crée la hiérarchie du site.
- Un lien interne se crée avec l'icône **maillon**, en cherchant la page par son nom.
:::

:::caution[Les pièges]
- Cliquer sur **+ Créer** sans survoler : vous créez un article, pas une page.
- Oublier de **publier** : un brouillon n'a pas d'adresse publique, et n'apparait pas dans les menus.
- Laisser les colonnes en largeur **Aucun** : elles restent étroites, à la largeur du texte.
:::

## Mise en pratique

Choisissez un sujet, et utilisez des contenus et des images en rapport avec lui. Exemple de résultat attendu : [Infocom Besançon](https://davidtrannoy8.wordpress.com/infocom-besancon/).

### Étape 1 : la page principale

Créez une première page avec au minimum :

- 1 titre ;
- 2 zones de 2 colonnes, chacune avec :
  - 1 titre,
  - 1 phrase avec du texte en **gras** et/ou en *italique*,
  - une image à côté de la phrase,
  - un bouton « + d'infos » (sans lien pour l'instant) ;
- une zone avec 3 images côte à côte (sur fond blanc) ;
- des espacements verticaux entre les zones.

Mettez les colonnes en **Grande largeur**, et vos titres, liens et boutons dans une couleur de votre choix.

![Page à reproduire : Infocom Besançon, présentation des parcours PUB et COM](../../../../assets/s1/creation-pages/page-exo-03.png)

### Étape 2 : deux sous-pages

Créez une nouvelle page avec :

- 1 titre de niveau 2 sur un fond de couleur (couleur de fond des colonnes) ;
- 1 zone de 2 colonnes, en **Grande largeur** :
  - 1re colonne : des paragraphes, 1 titre de niveau 3 (dans la couleur de votre charte), une liste à puces,
  - 2e colonne : une image avec une bordure de couleur, et des icônes de réseaux sociaux dans une zone avec un fond de couleur (mettez `#` comme adresse des icônes).

Publiez-la, puis **dupliquez-la** depuis la liste des pages, et modifiez les textes et les images de la copie.

Exemples : [le parcours COM](https://davidtrannoy8.wordpress.com/infocom-besancon/le-parcours-com/) et [le parcours PUB](https://davidtrannoy8.wordpress.com/infocom-besancon/le-parcours-pub/).

![Exemple de sous-page : Le parcours COM](../../../../assets/s1/creation-pages/page-exo-06.png)

### Étape 3 : relier les pages

- Définissez la page principale comme **page parente** des deux sous-pages.
- Sur la page principale, ajoutez sur les boutons « + d'infos » les liens vers les deux sous-pages.

:::note[Livrable]
- Une page principale et deux sous-pages publiées, reliées par une hiérarchie parent / enfant et par des liens.
- **Dépôt** : l'adresse de la page principale, dans la colonne correspondante du tableur partagé (lien dans [Ressources & contact](/cours/1a/ressources/)).
:::
