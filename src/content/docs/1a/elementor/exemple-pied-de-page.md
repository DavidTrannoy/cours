---
title: Exemple de création pour un pied de page
description: Construire pas à pas un pied de page en deux parties (appel à l'action, puis liens et crédits) avec l'éditeur V4 d'Elementor.
objectifs:
- Construire une bande d'appel à l'action efficace
- Répartir des éléments avec Espace entre et Retour à la ligne
- Régler la taille flexible d'un élément (Grossir, Rétrécir, Base)
- Afficher un second menu WordPress dans le pied de page
prerequis:
- '[Exemple de création pour un en-tête](/cours/1a/elementor/exemple-en-tete/)'
sidebar:
  order: 6
---

Le **pied de page** (ou *footer*) ferme chaque page du site. On le construit ici en **deux parties** :

1. une bande d'**appel à l'action** (*call-to-action*, ou CTA) : une phrase et un bouton qui invitent le visiteur à aller plus loin ;
2. un **pied de page classique** : le nom du site, des liens et les crédits.

Cette page reprend les deux dernières sections de la page de démonstration consacrée au mont Fuji, construites avec l'**éditeur V4** d'Elementor. Elle fait suite aux exemples de la [zone hero](/cours/1a/elementor/exemple-zone-hero/) et de l'[en-tête](/cours/1a/elementor/exemple-en-tete/), dont elle réutilise la classe `conteneur`.

![Le pied de page terminé : la bande d'appel à l'action, puis le pied de page classique](../../../../assets/s1/pied-de-page/01-resultat-zones.png)

:::note[Sur un vrai site]
Comme l'en-tête, le pied de page doit apparaitre sur **toutes** les pages : sur un vrai site, on le construit dans un modèle de pied de page avec UAE (voir [Menus, thèmes & widgets](/cours/1a/elementor/menus-themes-widgets/#3-créer-un-en-tête-et-un-pied-de-page-avec-uae)). La méthode de mise en page est la même.
:::

## 1. La structure

| Conteneur | Élément | Rôle |
|---|---|---|
| **Call-to-action** | Flexbox, balise **Section** | Fond bleu nuit, grandes marges, centre son enfant |
| ↳ **Conteneur CTA** | Flexbox, classe `conteneur` | Texte à gauche, bouton à droite |
| ↳↳ **Texte CTA** | Bloc Div | Le titre et la phrase |
| ↳↳ **Bouton CTA** | Bouton | Le lien vers la page à mettre en avant |
| **Pied de page** | Flexbox, balise **Footer** | Fond plus sombre, centre son enfant |
| ↳ **Conteneur pied** | Flexbox, classe `conteneur` | Nom du site, liens, crédits |
| ↳↳ **Nom du site** | Paragraphe | *Fujisan* |
| ↳↳ **Liens** | Flexbox | Contient le menu du pied de page |
| ↳↳↳ **Menu pied de page** | Widget **Menu de navigation** (UAE) | Affiche le menu WordPress *Fujisan – pied de page* |
| ↳↳ **Crédits** | Bloc Div à 100 % | La mention du site et les crédits photo, sur leur propre ligne |

![La structure des deux parties, dans le panneau Structure](../../../../assets/s1/pied-de-page/02-structure.png)

On retrouve, pour chacune des deux parties, le même schéma que pour le hero et l'en-tête : une **section** pour le fond, un **conteneur** (classe `conteneur`) pour le contenu.

## 2. La bande d'appel à l'action

### À quoi sert-elle ?

Arrivé en bas de la page, le visiteur a tout lu : c'est le bon moment pour lui proposer **une action**, et une seule. Ici : consulter les infos pratiques. Un bon call-to-action tient en trois éléments :

- un **titre** qui parle au visiteur (*Préparez votre visite…*) ;
- une **phrase** qui dit ce qu'il va trouver ;
- un **bouton** avec un verbe d'action (*Voir les infos pratiques*).

### La section

Glissez un **Flexbox**, avec la **Balise HTML** **Section**. Dans l'onglet **Style** :

| Section | Réglage | Valeur |
|---|---|---|
| **Mise en page** | Justifier le contenu / Aligner les éléments | Centre / Centre |
| **Espacement** | Marge interne | 88 px en haut et en bas, 24 px à droite et à gauche |
| **Arrière-plan** | Couleur | `#1B2A4A` (bleu nuit) |

![Le fond bleu nuit de la section Call-to-action](../../../../assets/s1/pied-de-page/03-cta-fond.png)

:::tip[Rompre avec le reste de la page]
Le fond sombre, qui rappelle le bleu nuit de la zone hero, marque une rupture nette avec les sections claires qui précèdent : le regard s'arrête sur la bande, et donc sur le bouton.
:::

### Le conteneur : texte à gauche, bouton à droite

Glissez un **Flexbox** dans la section et appliquez-lui la classe `conteneur` (champ **Classes**, liste des classes existantes). Revenez sur **local**, puis dans **Mise en page** :

| Réglage | Valeur | Pourquoi |
|---|---|---|
| **Direction** | Ligne | Le texte et le bouton côte à côte |
| **Justifier le contenu** | Espace entre (quatrième icône) | Le texte part à gauche, le bouton à droite |
| **Aligner les éléments** | Centre | Le bouton est centré verticalement face au texte |
| **Écarts** | 32 px | L'espace minimal entre le texte et le bouton |
| **Retour à la ligne** | Retour à la ligne | Le bouton passe sous le texte s'il manque de place |

![La mise en page du Conteneur CTA](../../../../assets/s1/pied-de-page/04-cta-conteneur.png)

### Le texte : une taille flexible

Glissez un **Bloc Div** dans le conteneur, puis dedans un **Titre** (étiquette **H2**) et un **Paragraphe**.

Sélectionnez le Bloc Div. Dans **Mise en page**, la partie **Enfant Flex** règle la façon dont il se comporte **dans son parent** (le Conteneur CTA, qui est un Flexbox). Choisissez **Taille flexible** personnalisée (l'icône crayon) et saisissez :

| Réglage | Valeur | Effet |
|---|---|---|
| **Grossir** | 1 | Le bloc prend toute la place que le bouton laisse libre |
| **Rétrécir** | 1 | Il peut se réduire si besoin |
| **Base** | 520 px | Sa largeur de référence |

![La partie Enfant Flex du Texte CTA](../../../../assets/s1/pied-de-page/05-cta-texte-flex.png)

:::note[Le responsive sans réglage mobile]
Grâce à la **Base** de 520 px et au **Retour à la ligne** du conteneur, le bouton passe **tout seul** sous le texte quand l'écran devient trop étroit pour les deux : il n'y a rien à régler en mode Mobile pour cette disposition.
:::

Réglez ensuite la typographie : titre en **38 px**, gras, blanc ; phrase en **17 px**, couleur `#D5DBE6` (gris très clair). Ajoutez une marge externe basse de 12 px sous le titre.

### Le bouton

Glissez un **Bouton** dans le conteneur, **après** le Bloc Div. Dans **Général**, saisissez le texte et le lien (`#` en attendant la page *Infos pratiques*). Dans **Style** :

| Section | Réglage | Valeur |
|---|---|---|
| **Typographie** | Graisse / Taille / Couleur | 600 / 16 px / blanc |
| **Espacement** | Marge interne | 15 px en haut et en bas, 28 px à droite et à gauche |
| **Arrière-plan** | Couleur | `#B83A24` (vermillon) |
| **Bordure** | Arrondi | 4 px |

![L'arrière-plan vermillon du bouton](../../../../assets/s1/pied-de-page/06-cta-bouton.png)

Ajoutez un état **Au survol** : cliquez sur les trois points (**⋮**) à droite de *local* ; la partie **États** propose *Normal*, *Au Survol*, *Focus* et *Actif*. Choisissez **Au Survol** et réglez un fond un peu plus sombre : `#9A2F1C`.

:::tip[Un seul bouton, une seule couleur]
Le vermillon est la couleur des boutons principaux du site (c'est aussi celle du bouton *Découvrir son histoire* dans le hero). En la réservant aux actions importantes, le visiteur apprend vite à les repérer.
:::

## 3. Le pied de page classique

### La section Footer

Glissez un **Flexbox** sous la bande CTA. Dans l'onglet **Général**, réglez la **Balise HTML** sur **Footer**.

![La balise HTML Footer](../../../../assets/s1/pied-de-page/07-pied-balise.png)

Dans **Style** : **Justifier le contenu** sur *Centre*, **Marge interne** de 48 px en haut et en bas et 24 px sur les côtés, **Arrière-plan** `#111A2C` (encore plus sombre que la bande CTA, pour bien séparer les deux parties).

### Le conteneur du pied de page

Glissez un **Flexbox** dans la section Footer, appliquez la classe `conteneur`, puis dans **Mise en page** (sur **local**) :

| Réglage | Valeur | Pourquoi |
|---|---|---|
| **Direction** | Ligne | |
| **Justifier le contenu** | Espace entre | Le nom du site à gauche, les liens à droite |
| **Aligner les éléments** | Centre | |
| **Écarts** | 24 px | |
| **Retour à la ligne** | Retour à la ligne | Indispensable pour que les crédits passent sur leur propre ligne (voir plus bas) |

![La mise en page du Conteneur pied](../../../../assets/s1/pied-de-page/08-pied-conteneur.png)

### Le nom du site

Glissez un **Paragraphe** dans le conteneur : *Fujisan*, en **22 px**, gras, blanc.

:::tip[Texte ou logo ?]
On aurait pu reprendre le logo de l'en-tête. Mais il est foncé, et donc invisible sur ce fond sombre : il faudrait une **version claire** du logo. Le nom du site en texte blanc est une solution simple, et souvent suffisante dans un pied de page.
:::

### Les liens : un second menu WordPress

Comme pour l'[en-tête](/cours/1a/elementor/exemple-en-tete/#6-le-menu-wordpress), les liens viennent d'un **menu WordPress**, affiché par le widget **Menu de navigation** d'UAE. Le pied de page n'affiche pas les mêmes liens que l'en-tête : on crée donc un **second menu**.

Dans **Apparence > Menus**, créez le menu *Fujisan – pied de page* et ajoutez-y cinq **liens personnalisés** (URL `#`) : *Mentions légales*, *Contact*, *Plan du site*, *Accessibilité*, *Crédits photos*. Enregistrez le menu.

![Le menu Fujisan – pied de page dans Apparence > Menus](../../../../assets/s1/pied-de-page/09-menu-wp.png)

Dans Elementor, glissez un **Flexbox** après le nom du site (balise **Div** : le widget ajoute sa propre balise `<nav>`) et réglez sa **Largeur** sur **auto** dans **Taille** : le bloc ne prend que la place du menu. Glissez-y le widget **Menu de navigation** d'**UAE**, puis dans **Contenu** :

- section **Menu** : choisissez **Fujisan – pied de page** ;
- section **Mise en page** : **Horizontal**, alignement à **gauche** ;
- partie **Responsive** : **Point de rupture** sur **Aucun**. Cinq petits liens tiennent sur un téléphone en passant à la ligne : pas besoin de bouton ☰ dans le pied de page.

![Le widget relié au menu Fujisan – pied de page](../../../../assets/s1/pied-de-page/09b-widget-menu.png)

![Point de rupture : Aucun, le menu reste horizontal sur mobile](../../../../assets/s1/pied-de-page/09c-widget-responsive.png)

Dans **Style > Menu principal** :

| Réglage | Valeur |
|---|---|
| **Marge interne horizontale / verticale** | 10 px / 10 px |
| **Effet au survol du lien** | Aucun |
| **Typographie** | 14 px, graisse 400 |
| **Couleur du texte** — *Normal* | `#C6CEDC` (gris clair) |
| **Couleur du texte** — *Au survol* et *Actif* | `#FFFFFF` (blanc) |

![L'onglet Style du menu du pied de page](../../../../assets/s1/pied-de-page/09d-widget-style.png)

![Au survol, le lien passe au blanc (ici Contact)](../../../../assets/s1/pied-de-page/09-lien-hover.png)

:::note[Les mentions légales]
Sur un vrai site, le pied de page doit donner accès aux **mentions légales** (obligatoires en France pour un site professionnel) et, si le site dépose des cookies ou collecte des données, à la **politique de confidentialité**. C'est l'endroit où les internautes les cherchent.
:::

### Les crédits, sur leur propre ligne

Glissez un **Bloc Div** à la fin du conteneur, avec deux **Paragraphes** : la mention du site et les crédits photo (en **13 px**, `#C6CEDC`).

Le réglage clé est dans **Taille** : une **Largeur** de **100 %**.

![Le bloc Crédits : 100 % de largeur](../../../../assets/s1/pied-de-page/10-credits-largeur.png)

Le conteneur est en ligne avec **Retour à la ligne** : un élément qui fait 100 % de la largeur ne peut tenir sur la même ligne que les autres, il passe donc **tout seul en dessous**. On obtient une deuxième ligne pleine largeur sans créer de conteneur supplémentaire.

Ajoutez enfin, sur ce bloc, une **Marge interne** haute de 20 px et une **bordure en haut seulement** de 1 px, couleur `#2A3650` (même méthode que la bordure basse de l'[en-tête](/cours/1a/elementor/exemple-en-tete/#le-fond-et-la-bordure-basse)) : un filet discret sépare les liens des crédits.

:::caution[Créditer les images]
Les photos du site de démonstration viennent de Wikimedia Commons. Certaines licences (comme **CC BY-SA**) **obligent** à citer l'auteur : le pied de page est l'endroit naturel pour le faire.
:::

## 4. Adapter au mobile

Grâce aux **retours à la ligne** et à la **Base** du texte CTA, presque tout s'adapte tout seul. En mode **Mobile**, il reste à réduire ce qui est trop grand :

| Élément | Réglage | Ordinateur | Mobile |
|---|---|---|---|
| Section Call-to-action | Marge interne | 88 px / 24 px | 64 px / 20 px |
| Titre CTA | Taille de police | 38 px | 30 px |
| Section Footer | Marge interne | 48 px / 24 px | 40 px / 20 px |

![Le pied de page sur mobile : le bouton passe sous le texte, les liens du menu passent à la ligne](../../../../assets/s1/pied-de-page/11-mobile.png)

## 5. Vérifier

Enregistrez, puis prévisualisez la page. Vérifiez :

- [ ] le texte de la bande CTA est lisible sur le fond bleu nuit, le bouton se voit tout de suite ;
- [ ] les cinq liens du menu *Fujisan – pied de page* s'affichent ;
- [ ] le bouton et les liens changent d'apparence au survol ;
- [ ] le contenu des deux parties est aligné sur celui du reste de la page (même classe `conteneur`) ;
- [ ] les crédits sont sur leur propre ligne, sous le filet ;
- [ ] en mode **Mobile**, le bouton passe sous le texte et rien ne déborde ;
- [ ] tous les liens `#` seront remplacés par les vraies pages (dans **Apparence > Menus**) avant la mise en ligne.

## À retenir

:::note[L'essentiel]
- Un pied de page en **deux parties** : une bande d'**appel à l'action** (une seule action, un seul bouton), puis le **pied de page** classique.
- Chaque partie suit le schéma **section + conteneur** : la classe `conteneur` aligne tout le site.
- **Espace entre** + **Retour à la ligne** : les éléments se répartissent sur grand écran et passent à la ligne sur petit écran.
- **Enfant Flex** (Grossir, Rétrécir, Base) règle la place d'un élément dans son parent Flexbox.
- Un élément à **100 %** de largeur dans un Flexbox avec retour à la ligne passe sur sa propre ligne.
- Un **menu WordPress par zone** : *Fujisan – en-tête* et *Fujisan – pied de page*, chacun affiché par son widget **Menu de navigation**.
:::

:::caution[Les pièges]
- Oublier le **Retour à la ligne** du conteneur : les crédits à 100 % écrasent tout le reste sur une seule ligne.
- Un logo foncé sur un fond foncé : prévoir une version claire, ou utiliser du texte.
- Plusieurs boutons de même couleur dans la bande CTA : le visiteur ne sait plus lequel choisir.
- Oublier les **mentions légales** et les **crédits** des images.
:::
