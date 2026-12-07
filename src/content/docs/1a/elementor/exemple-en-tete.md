---
title: Exemple de création pour un en-tête
description: Construire pas à pas un en-tête en 1/4 – 3/4 (logo et menu) avec l'éditeur V4 d'Elementor.
objectifs:
- Répartir deux zones en pourcentages (1/4 – 3/4)
- Réutiliser la classe globale conteneur
- Afficher un menu WordPress avec le widget Menu de navigation d'UAE
- Régler les états du menu et sa version mobile
prerequis:
- '[Exemple de création pour une zone hero](/cours/1a/elementor/exemple-zone-hero/)'
- '[Menus, thèmes & widgets](/cours/1a/elementor/menus-themes-widgets/)'
sidebar:
  order: 5
---

L'**en-tête** (ou *header*) est la bande qui ouvre chaque page : le logo à gauche, le menu de navigation à droite. On le construit ici avec une répartition classique **1/4 – 3/4** : un quart de la largeur pour le logo, trois quarts pour le menu.

Cette page reprend l'en-tête de la page de démonstration consacrée au mont Fuji, construit avec l'**éditeur V4** d'Elementor (voir [Mise en page avec Elementor V4](/cours/1a/elementor/mise-en-page-elementor/)). Elle fait suite à l'[exemple de la zone hero](/cours/1a/elementor/exemple-zone-hero/), dont elle réutilise la classe `conteneur`.

![L'en-tête terminé : la zone logo occupe 25 % de la largeur, la zone menu 75 %](../../../../assets/s1/en-tete/01-resultat-zones.png)

:::note[Sur un vrai site]
Ici, l'en-tête est construit **dans une page**, pour l'exercice. Sur un vrai site, il doit apparaitre sur **toutes** les pages : on le construit alors dans un modèle d'en-tête (avec UAE, voir [Menus, thèmes & widgets](/cours/1a/elementor/menus-themes-widgets/#3-créer-un-en-tête-et-un-pied-de-page-avec-uae)). La méthode reste exactement la même, y compris pour le menu : un menu WordPress, affiché par le widget **Menu de navigation**.
:::

## 1. La structure

L'en-tête repose sur quatre conteneurs imbriqués et un widget :

| Conteneur | Élément | Rôle |
|---|---|---|
| **En-tête** | Flexbox, balise **Header** | Fond blanc, bordure basse, marges. Il **centre** son unique enfant. |
| **Conteneur** | Flexbox, classe `conteneur` | Limite la largeur à 1500 px. Il place ses deux zones **côte à côte**. |
| **Zone logo (1/4)** | Bloc Div | **25 %** de la largeur. Contient le logo. |
| **Zone menu (3/4)** | Flexbox | **75 %** de la largeur. Contient le menu. |
| ↳ **Menu principal** | Widget **Menu de navigation** (UAE) | Affiche le menu WordPress *Fujisan – en-tête*, aligné à droite. |

![La structure de l'en-tête, dans le panneau Structure](../../../../assets/s1/en-tete/02-structure.png)

On retrouve le même principe que pour la zone hero : un premier conteneur pour le **fond**, un second pour le **contenu**. Comme la classe `conteneur` est la même, le logo de l'en-tête s'aligne exactement sur le texte du hero, juste en dessous.

:::tip[Renommer les éléments]
Dans le panneau **Structure**, double-cliquez sur le nom d'un élément pour le renommer (*En-tête*, *Zone logo (1/4)*, *Menu principal*…) : on s'y retrouve beaucoup plus vite.
:::

## 2. La section En-tête

### La balise Header

Glissez un **Flexbox** en haut de la page. Dans l'onglet **Général**, réglez la **Balise HTML** sur **Header**.

![La balise HTML Header](../../../../assets/s1/en-tete/03-balise-header.png)

La balise `<header>` indique aux navigateurs, aux moteurs de recherche et aux lecteurs d'écran que cette zone est l'en-tête du site.

### Centrer son enfant (Mise en page)

Dans l'onglet **Style**, section **Mise en page** :

| Réglage | Valeur | Pourquoi |
|---|---|---|
| **Direction** | Ligne (réglage par défaut) | |
| **Justifier le contenu** | Centre | Le Conteneur est centré horizontalement |
| **Aligner les éléments** | Centre | Le Conteneur est centré verticalement |

![La mise en page de la section En-tête](../../../../assets/s1/en-tete/04-mise-en-page.png)

### Les marges (Espacement)

Dans **Espacement**, déverrouillez le **cadenas** de la **Marge interne** et saisissez **14 px** en haut et en bas, **24 px** à droite et à gauche. Un en-tête doit rester **compact** : il occupe le haut de chaque page.

![La marge interne de l'en-tête](../../../../assets/s1/en-tete/05-espacement.png)

### Le fond et la bordure basse

- Dans **Arrière-plan**, réglez la **Couleur** sur blanc (`#FFFFFF`).
- Dans **Bordure**, choisissez la **Couleur de bordure** `#E2E5EA` (gris très clair) et le **Type de bordure** *Solide*.

![La section Bordure](../../../../assets/s1/en-tete/06-bordure.png)

Pour n'avoir une bordure **qu'en bas**, cliquez sur l'icône à droite de **Largeur de bordure** : elle affiche les quatre côtés séparément. Saisissez **0** en haut, à droite et à gauche, **1** en bas.

![Une bordure de 1 px, uniquement en bas](../../../../assets/s1/en-tete/07-bordure-cotes.png)

Ce simple filet sépare l'en-tête du contenu, sans alourdir la page.

## 3. Le Conteneur

### Réutiliser la classe `conteneur`

Glissez un second **Flexbox** **à l'intérieur** de la section En-tête. Dans l'onglet **Style**, cliquez dans le champ **Classes** : la liste **Existing classes** propose les classes déjà créées sur le site. Choisissez `conteneur`.

![La classe conteneur, déjà créée pour la zone hero, dans la liste des classes existantes](../../../../assets/s1/en-tete/08-conteneur-classe.png)

Il n'y a rien d'autre à régler pour la largeur : la classe apporte déjà sa **Largeur maxi** de 1500 px. C'est tout l'intérêt d'une classe globale.

:::caution[Si la classe n'apparait pas]
Une classe créée dans l'éditeur n'est enregistrée qu'au moment où l'on **publie** la page (voir [la zone hero](/cours/1a/elementor/exemple-zone-hero/#lui-créer-une-classe-globale)). Si `conteneur` ne figure pas dans la liste, publiez d'abord la page où vous l'avez créée.
:::

### Placer les deux zones côte à côte

Cliquez sur **local** pour revenir aux réglages propres à l'élément. Dans **Mise en page**, laissez la **Direction** sur **Ligne** et réglez **Aligner les éléments** sur **Centre** : le logo et le menu sont centrés verticalement l'un par rapport à l'autre.

![La mise en page du Conteneur : direction en ligne, éléments centrés](../../../../assets/s1/en-tete/09-conteneur-mise-en-page.png)

:::caution[Pas d'écart dans ce conteneur]
Laissez les **Écarts** vides. Les deux zones font 25 % + 75 % = 100 % de la largeur : un écart de quelques pixels en plus suffirait à faire déborder la zone menu, ou à la faire passer à la ligne.
:::

## 4. La zone logo (1/4)

### Le Bloc Div à 25 %

Glissez un **Bloc Div** dans le Conteneur. Dans **Style > Taille**, saisissez **25** dans **Largeur**, puis cliquez sur l'unité **PX** pour choisir **%**.

![La zone logo : 25 % de la largeur du Conteneur](../../../../assets/s1/en-tete/10-zone-logo-largeur.png)

Un **pourcentage** se calcule par rapport au parent : la zone logo fera toujours le quart du Conteneur, quelle que soit la largeur de l'écran.

:::note[Pourquoi un Bloc Div ?]
La zone logo ne contient qu'un seul élément, qu'il n'y a pas à aligner : un **Bloc Div**, plus simple et plus léger qu'un Flexbox, suffit.
:::

### Le logo

Glissez un élément **Image** dans la zone logo. Dans l'onglet **Général** :

- choisissez le logo dans la médiathèque (un PNG à fond transparent) ;
- gardez la **Résolution** sur **Entier** ;
- dans **Lien**, indiquez l'adresse de la page d'accueil (ici `#`, en attendant).

![Le logo et son lien vers l'accueil](../../../../assets/s1/en-tete/11-logo-general.png)

:::tip[Le logo ramène à l'accueil]
C'est une convention que tous les internautes connaissent : un clic sur le logo ramène à la page d'accueil. Pensez aussi au **texte alternatif** du logo dans la médiathèque (par exemple *Fujisan, retour à l'accueil*).
:::

Dans **Style > Taille**, réglez la **Largeur** sur **160 px** et la **Hauteur** sur **auto** : le logo garde ses proportions.

![La taille du logo](../../../../assets/s1/en-tete/12-logo-taille.png)

## 5. La zone menu (3/4)

### Le Flexbox à 75 %

Glissez un **Flexbox** dans le Conteneur, **après** la zone logo. Laissez sa **Balise HTML** sur **Div** : le widget de menu que l'on va y placer produit déjà sa propre balise `<nav>`.

Dans **Style > Mise en page**, réglez **Justifier le contenu** sur **Fin** (troisième icône) : le menu se cale **à droite**.

![La mise en page de la zone menu](../../../../assets/s1/en-tete/14-menu-mise-en-page.png)

Puis, dans **Taille**, saisissez **75 %** dans **Largeur**.

![La zone menu : 75 % de la largeur](../../../../assets/s1/en-tete/15-menu-largeur.png)

## 6. Le menu WordPress

Plutôt que de saisir les liens un par un dans Elementor, on les range dans un **menu WordPress**. Le widget de menu ira ensuite les **chercher automatiquement** : pour ajouter, renommer ou réordonner un lien, il suffira de modifier le menu, sans rouvrir Elementor (voir [Menus, thèmes & widgets](/cours/1a/elementor/menus-themes-widgets/)).

### Créer le menu

Dans le tableau de bord, allez dans **Apparence > Menus**, cliquez sur **créez un nouveau menu**, nommez-le *Fujisan – en-tête* et cliquez sur **Créer le menu**.

### Ajouter les liens

Les pages du site n'existent pas encore : on ajoute des **liens personnalisés**. Ouvrez la boite **Liens personnalisés**, saisissez `#` dans **URL** et le texte du lien (*Accueil*, *Histoire & culture*…) dans **Texte du lien**, puis cliquez sur **Ajouter au menu**. Recommencez pour les six liens, puis **Enregistrer le menu**.

![Apparence > Menus : le menu Fujisan – en-tête, ses six liens personnalisés, et la boite Liens personnalisés à gauche](../../../../assets/s1/en-tete/16-menus-wp.png)

La flèche à droite d'un lien affiche ses réglages : on y modifie l'**URL** et le **titre de la navigation** (le texte affiché). Glissez les liens pour changer leur ordre.

![Les réglages d'un lien du menu : URL #, titre Accueil](../../../../assets/s1/en-tete/16c-lien-url.png)

:::tip[Le lien `#`]
Le lien `#` réserve la place : le clic ne mène nulle part (voir [les liens personnalisés](/cours/1a/elementor/menus-themes-widgets/#prévoir-une-page-qui-nexiste-pas-encore)). Une fois les pages publiées, on remplace chaque lien personnalisé par la **page** correspondante (boite **Pages**) : le lien se mettra à jour tout seul si l'adresse de la page change.
:::

:::note[Et l'emplacement du menu ?]
Les cases **Emplacement du menu** (*En-tête*, *Pied de page*) servent au **thème** : elles disent à Hello Elementor où afficher le menu dans son propre en-tête. Ici, c'est le widget qui affiche le menu : inutile de cocher une case.
:::

## 7. Le widget Menu de navigation

### Ajouter le widget

Dans le panneau des éléments, cherchez *menu de navigation*. Deux widgets portent ce nom : celui de **WordPress** (le logo W, très limité) et celui d'**UAE** (le badge *UAE*). Glissez celui d'**UAE** dans la zone menu.

![Les deux widgets Menu de navigation : prendre celui marqué UAE](../../../../assets/s1/en-tete/17-widget-recherche.png)

### Choisir le menu (Contenu)

Dans l'onglet **Contenu**, section **Menu**, choisissez **Fujisan – en-tête**. Les six liens apparaissent aussitôt : le widget les a récupérés dans **Apparence > Menus**.

![Le widget relié au menu Fujisan – en-tête](../../../../assets/s1/en-tete/17b-widget-menu.png)

Dans la section **Mise en page** :

| Réglage | Valeur | Pourquoi |
|---|---|---|
| **Mise en page** | Horizontal | Les liens côte à côte |
| **Alignement** | Droite (troisième icône) | Le menu se cale à droite de la zone |
| **Point de rupture** (Responsive) | Mobile (767px >) | En dessous de 767 px, les liens sont remplacés par un bouton ☰ |
| **Alignement** (Responsive) | Droite | Le bouton ☰ est placé à droite |

![La mise en page du widget, et sa partie Responsive](../../../../assets/s1/en-tete/18-widget-mise-en-page.png)

:::caution[Un widget V3 dans une page V4]
Le **Menu de navigation** d'UAE est un widget **classique** (V3) : il n'a ni champ **Classes**, ni états *local* / *Au survol*. Ses réglages se font dans ses onglets **Contenu**, **Style** et **Avancé**, comme pour tous les widgets présentés dans [Menus, thèmes & widgets](/cours/1a/elementor/menus-themes-widgets/). Il fonctionne sans problème dans un Flexbox V4.
:::

### Le style du menu (Style)

Dans l'onglet **Style**, section **Menu principal** :

| Réglage | Valeur |
|---|---|
| **Marge interne horizontale / verticale** | 14 px / 12 px (zone cliquable plus confortable) |
| **Effet au survol du lien** | Souligné, animation *Fade* |
| **Typographie** (icône crayon) | 15 px, graisse 500 |
| **Couleur du texte** (onglet *Normal*) | `#3A4658` (gris bleuté) |

![L'onglet Style du widget : marges internes, effet Souligné, typographie](../../../../assets/s1/en-tete/19-widget-style.png)

Les onglets **Normal**, **Au survol** et **Actif** jouent le rôle des états. Dans **Au survol**, passez la **Couleur du texte** à `#16202E` (plus foncé) et la **Couleur d'effet de survol du lien** (le soulignement) au vermillon `#B83A24`.

![L'onglet Au survol : texte plus foncé, soulignement vermillon](../../../../assets/s1/en-tete/19b-widget-survol.png)

Réglez les mêmes couleurs dans l'onglet **Actif**.

![Au survol, le lien fonce et se souligne de vermillon](../../../../assets/s1/en-tete/19c-survol-resultat.png)

:::tip[Le lien de la page en cours, automatiquement]
L'onglet **Actif** s'applique **tout seul** au lien de la page sur laquelle se trouve le visiteur : WordPress sait quelle page est affichée. Avec des liens `#`, aucun lien n'est encore actif ; il le deviendra dès que le menu pointera vers les vraies pages.
:::

## 8. Adapter au mobile

Sur un téléphone, six liens ne tiennent pas sur une ligne : c'est le widget qui s'en charge, grâce au **Point de rupture** réglé plus haut. En dessous de 767 px, les liens sont remplacés par le bouton ☰ (le « burger »).

Il reste à partager la largeur entre le logo et le bouton. Passez en mode **Mobile** et modifiez :

| Élément | Réglage | Ordinateur | Mobile |
|---|---|---|---|
| Section En-tête | Marge interne | 14 px / 24 px | 12 px / 16 px |
| Conteneur | Aligner les éléments | Centre | **Début** (le logo reste en haut quand le menu s'ouvre) |
| Zone logo | Largeur | 25 % | **50 %** |
| Zone menu | Largeur | 75 % | **50 %** |

![L'en-tête en mode Mobile : le logo à gauche, le bouton ☰ à droite](../../../../assets/s1/en-tete/20-mobile.png)

Un clic sur ☰ déroule les liens sous le bouton ; l'icône devient une croix pour refermer le menu.

![Le menu ouvert sur mobile](../../../../assets/s1/en-tete/21-mobile-ouvert.png)

:::note[Les couleurs du menu mobile]
Dans **Style**, la section **Liste déroulante** règle les couleurs des liens du menu ouvert, et la section **Icône de déclenchement et de fermeture du menu** la couleur et la taille du bouton ☰.
:::

:::tip[Et en 2e année ?]
Ce menu mobile suffit pour un premier site. En 2e année, on ira plus loin sur le responsive avec une extension dédiée, **Responsive Menu** (voir [Responsive & performance](/cours/2a-portfolio/realisation/responsive-performance/#menu-responsive)).
:::

## 9. Vérifier

Enregistrez, puis prévisualisez la page. Vérifiez :

- [ ] le logo est à gauche, les liens à droite, alignés au centre verticalement ;
- [ ] le logo et le menu sont alignés sur le contenu du reste de la page (même classe `conteneur`) ;
- [ ] les six liens du menu WordPress s'affichent, dans le bon ordre ;
- [ ] chaque lien change d'apparence au survol ;
- [ ] en mode **Mobile**, le bouton ☰ remplace les liens et déroule le menu ;
- [ ] un lien ajouté dans **Apparence > Menus** apparait dans l'en-tête sans retoucher Elementor.

![L'en-tête terminé](../../../../assets/s1/en-tete/01b-resultat.png)

## À retenir

:::note[L'essentiel]
- Une répartition **1/4 – 3/4** : deux zones en **%** (25 % et 75 %) dans un Flexbox en ligne, **sans écart**.
- La balise **Header** donne du sens à l'en-tête ; le widget de menu ajoute lui-même la balise `<nav>`.
- La classe `conteneur` aligne l'en-tête sur le reste de la page : on la **réutilise**, on ne la recrée pas.
- Les liens sont rangés dans un **menu WordPress** (**Apparence > Menus**) ; le widget **Menu de navigation** d'UAE les récupère automatiquement.
- Le widget se règle dans ses onglets **Contenu** et **Style** : onglets *Normal*, *Au survol*, *Actif* pour les couleurs, **Point de rupture** pour le bouton ☰ sur mobile.
:::

:::caution[Les pièges]
- Un **écart** dans le Conteneur : 25 % + 75 % + l'écart dépassent 100 %.
- L'unité laissée en **PX** au lieu de **%** pour les zones.
- Prendre le **Menu de navigation** de WordPress au lieu de celui d'**UAE**.
- Saisir les liens à la main dans Elementor : chaque modification oblige à rouvrir la page (et, sur un vrai site, toutes les pages).
- Des liens `#` oubliés au moment de publier le site : remplacez-les par les vraies pages dans **Apparence > Menus**.
:::
