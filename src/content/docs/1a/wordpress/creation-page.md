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

| Chemins :                                                      |                                                                        |
| -------------------------------------------------------------- | ---------------------------------------------------------------------- |
| ![Menu Pages > Ajouter](../../../../assets/s1/creation-pages/page-001.png) | ![Raccourci de création rapide](../../../../assets/s1/creation-pages/page-002.png) |

:::caution[Attendez !]
C'est le survol qui fait apparaitre le sous-menu, si vous cliquez directement sur "+ Créer", vous allez créer un article, et non une page.
:::

## 2. Partir d'une composition, ou d'une page vierge

WordPress propose des **compositions** (patterns) prêtes à l'emploi pour démarrer plus vite. 

![Choix d'une composition de départ](../../../../assets/s1/creation-pages/page-003.png)

Fermez cette fenêtre pour composer entièrement à la main.
## 3. Ajouter des blocs

Tout, dans l'éditeur, est un **bloc** : un paragraphe, une image, un titre, des colonnes, etc.

Méthodologie :

1. **Création de colonnes**
2. Insertion de blocs (ou widgets) dans les colonnes
3. Espacement, alignement des zones et blocs
4. Style des zones & blocs

Cliquez sur `+` pour ouvrir le sélecteur de blocs : 

![Ajout de bloc](../../../../assets/s1/creation-pages/page-003-2.png)

Utilisez la recherche pour aller plus vite : 

![Recherche de blocs (ici "colonnes")](../../../../assets/s1/creation-pages/page-004.png)
![Variantes de mise en colonnes](../../../../assets/s1/creation-pages/page-005.png)

Exemple d'ajout de 2 colonnes (50/50)

![Options-1](../../../../assets/s1/creation-pages/page-007.png)

Au clic sur le +, WordPress vous propose d'ajouter des widgets : 

![Options-1](../../../../assets/s1/creation-pages/page-008.png)

Si vous ajoutez un titre, vous pouvez le saisir puis effectuer des réglages via les options affichées sous le titre : 

![Options-1](../../../../assets/s1/creation-pages/page-006.png)

Les blocs sont classés par catégories : Texte, Média, Design...

![Blocs de type Texte](../../../../assets/s1/creation-pages/page-010.png)
![Blocs de type Média](../../../../assets/s1/creation-pages/page-011.png)
![Blocs de type Design](../../../../assets/s1/creation-pages/page-012.png)

## 4. Manipuler et organiser les blocs

Chaque bloc sélectionné affiche sa propre barre d'outils : déplacer, transformer, changer sa largeur d'affichage...
Exemple pour un bloc "Titre"

![Titre de niveau 2 sélectionné, avec sa barre d'outils](../../../../assets/s1/creation-pages/page-013.png)

:::tip[La largeur d'affichage d'un bloc]
Pour les blocs image ou colonnes notamment, vous pouvez choisir leur largeur : **Aucun** (largeur du texte), **Grande largeur**, ou **Pleine largeur** (bord à bord).

Privilégiez l'option "Grande largeur".
:::

![Options de largeur d'un bloc](../../../../assets/s1/creation-pages/page-018.png)

:::tip[La vue en liste, votre meilleure alliée]
Le bouton "Vue en liste" (ou "Structure"), accessible via le bouton de droite ci-dessous, affiche l'arborescence complète de vos blocs. Très utile dès que la page se complexifie (colonnes imbriquées, groupes...), pour sélectionner ou réorganiser un bloc sans le chercher visuellement dans la page.
:::

![Vue en liste / structure des blocs de la page](../../../../assets/s1/creation-pages/page-020.png)

## 5. Personnaliser l'apparence d'un bloc

Le panneau latéral droit (onglet **Bloc**) permet, pour un bloc "Titre", d'ajuster la couleur (texte, arrière-plan, lien) et la typographie (taille) du bloc sélectionné.

![Réglages de couleur et typographie d'un bloc](../../../../assets/s1/creation-pages/page-021.png)

Les options proposées varient selon le type de bloc sélectionné.
## 6. Publier et configurer la page

Une fois votre contenu prêt, cliquez sur **Publier** (en haut à droite).

![Bouton Publier](../../../../assets/s1/creation-pages/page-exo-04.png)

Une confirmation s'affiche avec l'adresse de la page dans la zone de droite, vous pouvez "Voir la page" ou "Copier" l'URL de la page pour la partager, ou la coller dans un tableur.

![Confirmation de publication avec l'adresse de la page](../../../../assets/s1/creation-pages/page-exo-05.png)

:::note[Organiser vos pages entre elles]
Dans le panneau **Page > Attributs de page**, vous pouvez définir une **page parente** (pour créer une hiérarchie, voir la page [Les pages](/cours/1a/wordpress/pages/)) et un **ordre** d'affichage dans le menu.
:::

![Attributs de page : page parente et ordre](../../../../assets/s1/creation-pages/page-exo-07.png)

## 7. Lier une page à une autre

Pour créer un lien vers une autre page de votre site (par exemple, un bouton "Plus d'infos"), sélectionnez le texte ou le bouton, cliquez sur l'icône lien (maillon de chaîne, à gauche du B ci-dessous), puis recherchez directement le nom de la page cible.

![Recherche d'une page existante pour créer un lien interne](../../../../assets/s1/creation-pages/page-exo-08.png)

---

## 8. MISE EN PRATIQUE

### Exercice

**Créez une 1re page** avec au minimum :

 - 1 titre
 - 2 zones sur 2 colonnes avec pour chacune :
	 - 1 titre
	 - 1 phrase avec :
		 - du texte en gras et/ou du texte en italique.
		 - une image à côté de chaque phrase
		 - un bouton « + d’infos » (sans lien pour l’instant)
 - Des espacements verticaux entre les zones
 - Une zone avec 3 images l’une à côté de l’autre (sur fond blanc)

 - Faites en sorte que les colonnes soient en « grande largeur »
 - Mettez vos titres, liens et boutons dans une couleur de votre choix.

Insérez des contenus et des images liés à un sujet de votre choix.

Exemple de page : [https://davidtrannoy8.wordpress.com/infocom-besancon/](https://davidtrannoy8.wordpress.com/infocom-besancon/)

![Page à reproduire : Infocom Besançon, présentation des parcours PUB et COM](../../../../assets/s1/creation-pages/page-exo-03.png)

:::tip[Publiez la page]
N'oubliez pas de "Publier", puis de copier/coller l'URL de la page dans le tableur ([ressources](/cours/1a/ressources/))
:::

Ensuite, créez 1 nouvelle page avec :

- 1 titre de niveau 2 sur un fond de couleur de votre choix (modifier la couleur de fond des colonnes)
- 1 zone de colonnes avec :
	- En 1re colonne :
		- des paragraphes de contenus
		- 1 titre de niveau 3 (dans la couleur de votre charte graphique)
		- une liste à puce
	- En 2e colonne :
		- une image avec des bordures de la couleur de votre choix
		- des icônes de réseaux sociaux dans une zone avec un fond de couleur (vous devez renseigner une URL pour vos icônes RS, mettez #).
- Faites en sorte que les colonnes soient en « grande largeur »

Reprenez des contenus et images en rapport avec votre première page, pensez à publier vos sous-pages.

Puis dupliquez cette page (depuis la liste des pages), et modifiez ses contenus (textes et images).

Exemple de pages :

- [https://davidtrannoy8.wordpress.com/infocom-besancon/le-parcours-com/](https://davidtrannoy8.wordpress.com/infocom-besancon/le-parcours-com/)
- [https://davidtrannoy8.wordpress.com/infocom-besancon/le-parcours-pub/](https://davidtrannoy8.wordpress.com/infocom-besancon/le-parcours-pub/)

![Exemple de page de destination : Le parcours COM](../../../../assets/s1/creation-pages/page-exo-06.png)

N'oubliez pas de définir la première page créée comme "parente" à ces 2 nouvelles sous-pages.

Modifiez la 1re page pour ajouter des liens vers ces nouvelles pages sur les boutons.

:::note[Récap : livrable de l'exercice]
- Une première page avec des contenus généralistes
- Deux sous-pages avec des contenus plus précis et avec une hiérarchie de pages cohérente (page parente/enfant).

- L'URL de la première page créée doit être ajoutée dans la colonne correspondante dans le tableur partagé (voir [ressources](/cours/1a/ressources/))
:::
