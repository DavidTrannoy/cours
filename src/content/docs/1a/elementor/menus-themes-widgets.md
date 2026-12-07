---
title: Menus, thèmes & widgets
description: Créer les menus dans WordPress, puis construire l'en-tête et le pied de page avec Ultimate Addons for Elementor (UAE).
objectifs:
- Créer et organiser un menu dans Apparence > Menus
- Comprendre le rôle de l'en-tête et du pied de page
- Créer un en-tête et un pied de page avec UAE, et choisir où ils s'affichent
- Afficher un menu avec le widget Menu de navigation
prerequis:
- "[Bases d'Elementor](/cours/1a/elementor/bases-elementor/)"
sidebar:
  order: 3
---

Le menu de navigation est ce qui permet à vos visiteurs de circuler sur le site. Sa construction se fait en deux temps :

1. **WordPress** gère le *contenu* du menu : quelles pages, dans quel ordre, avec quels sous-menus.
2. **Elementor** (avec l'extension *Ultimate Addons for Elementor*, abrégée **UAE**) gère l'*affichage* : où le menu apparait, et à quoi il ressemble.

## 1. Éditer un menu dans WordPress

L'édition des menus se trouve dans **Apparence > Menus**.

![Le sous-menu Menus dans Apparence](../../../../assets/s1/menus-uae/01-apparence-menus.png)

### Créer un menu

WordPress permet de créer **plusieurs menus**, que l'on distingue par leur **nom** (ici, un menu appelé `top`). Pour en ajouter un, cliquez sur le lien **créez un nouveau menu** en haut de l'écran.

![Le nom du menu dans Structure du menu](../../../../assets/s1/menus-uae/02-nom-du-menu.png)

### Ajouter et organiser les éléments

L'écran d'édition est séparé en deux colonnes :

- à gauche, **Ajouter des éléments de menu** : les pages, articles, liens personnalisés et catégories que l'on peut insérer dans le menu ;
- à droite, **Structure du menu** : le menu tel qu'il sera construit.

![L'éditeur de menu : éléments disponibles à gauche, structure du menu à droite](../../../../assets/s1/menus-uae/05-editeur-de-menu.png)

Pour ajouter des éléments :

1. Dans la colonne de gauche, ouvrez un type de contenu (par exemple **Pages**). L'onglet **Rechercher** aide à retrouver une page précise.
2. Cochez les éléments voulus, puis cliquez sur **Ajouter au menu**.
3. Ils apparaissent à droite, dans **Structure du menu**.

:::caution[Seules les pages publiées sont proposées]
Une page doit être **publiée** pour apparaitre dans la liste de gauche. Un brouillon n'y figure pas : si une page reste introuvable, vérifiez son statut dans **Pages**, et publiez-la d'abord.
:::

Ensuite, **déplacez les éléments par glisser-déposer** pour fixer l'ordre. Un élément décalé vers la droite, sous un autre, devient un **sous-élément** : c'est ainsi que l'on construit un menu déroulant (dans la capture, *Infocom option PUB* et *Infocom option COM* sont des sous-éléments de *Info-Com Besançon*). La flèche à droite de chaque élément donne accès à ses options (libellé affiché, etc.).

:::caution[Pensez à enregistrer]
Rien n'est pris en compte tant que vous n'avez pas cliqué sur **Enregistrer le menu**, en bas à droite de la structure.
:::

### Prévoir une page qui n'existe pas encore

Si vous voulez construire la structure du menu avant d'avoir créé (ou publié) toutes les pages, utilisez un **lien personnalisé** : c'est un élément de menu dont vous choisissez vous-même l'adresse. L'élément *Accueil* de la capture en est un.

1. Dans la colonne de gauche, ouvrez l'encart **Liens personnalisés**.
2. Dans **URL**, saisissez `#`.
3. Dans **Texte du lien**, saisissez le nom qui doit apparaitre dans le menu (par exemple *Contact*).
4. Cliquez sur **Ajouter au menu**, puis placez l'élément où vous le souhaitez.

Le lien `#` ne mène nulle part : le clic laisse le visiteur sur la page en cours. Il réserve la place dans le menu en attendant la vraie page.

:::tip[Remplacer le lien par la vraie page]
Une fois la page publiée, vous avez deux possibilités :

- supprimer l'élément `#` du menu, puis ajouter la page depuis l'encart **Pages** ;
- ou ouvrir l'élément avec la flèche à sa droite et remplacer `#` dans le champ **URL** par l'adresse de la page.

Pensez ensuite à cliquer sur **Enregistrer le menu**.
:::

:::note[Un lien `#` pour un menu déroulant]
Le lien `#` sert aussi pour un élément parent qui n'a pas de page propre et ne sert qu'à regrouper des sous-éléments (par exemple *Nos services*, qui ouvre un sous-menu).
:::

### Choisir où le menu s'affiche

Sous la structure du menu, le bloc **Réglages du menu** permet de choisir son **emplacement**. Les emplacements proposés (ici *En-tête* et *Pied de page*) dépendent du thème utilisé.

![Réglages du menu : choix de l'emplacement](../../../../assets/s1/menus-uae/03-reglages-menu-emplacement.png)

La case **Ajouter automatiquement les pages de premier niveau à ce menu** ajoute au menu chaque nouvelle page de premier niveau que vous créez. Laissez-la décochée si vous voulez garder la maîtrise du contenu du menu.

On peut aussi gérer les emplacements depuis **Apparence > Personnaliser > Menus**. Cet écran indique sur quel emplacement chaque menu est actuellement réglé, et permet d'en créer un nouveau.

![Les menus dans la personnalisation du thème](../../../../assets/s1/menus-uae/04-personnaliser-menus.png)

:::caution[Selon le thème]
Certains thèmes ne proposent pas l'édition du menu via **Apparence > Menus**. Il faut alors passer par la personnalisation du thème pour modifier les menus.
:::

## 2. Comprendre le haut et le bas de page

Une page web se découpe en trois zones :

- le **haut de page** (header, ou *en-tête*) : logo, menu de navigation, etc. ;
- la **zone principale** : le contenu propre à chaque page ;
- le **pied de page** (footer) : mentions légales, liens utiles, contacts, etc.

![Haut de page, zone principale et pied de page sur un site existant](../../../../assets/s1/menus-uae/06-header-footer-zones.png)

Le haut et le bas de page sont **identiques sur l'ensemble du site** : seule la zone principale change d'une page à l'autre. C'est donc dans le haut de page que l'on place le menu principal, et souvent dans le pied de page que l'on place un menu secondaire.

Ces deux zones appartiennent au **thème**, pas à la page : on ne les modifie pas en éditant une page avec Elementor. C'est ici qu'intervient UAE.

## 3. Créer un en-tête et un pied de page avec UAE

L'extension **Ultimate Addons for Elementor** ajoute au menu de WordPress une entrée **UAE**. Elle contient notamment le **Constructeur d'en-tête et de pied de page**.

![Le menu UAE dans l'administration WordPress](../../../../assets/s1/menus-uae/07-uae-menu-admin.png)

Il permet de **construire un en-tête ou un pied de page avec Elementor**, exactement comme une page : on y place des conteneurs et des widgets. Pour en créer un, cliquez sur le bouton **Créer un en-tête/pied de page**.

![Le bouton Créer un en-tête/pied de page](../../../../assets/s1/menus-uae/08-uae-creer-entete-pied.png)

### Définir quand il s'affiche

Chaque modèle possède un bloc d'options, **Elementor Header & Footer Builder Options** :

![Options d'un modèle d'en-tête](../../../../assets/s1/menus-uae/09-uae-options-modele.png)

| Option | Rôle |
|---|---|
| **Type de modèle** | Indique si ce modèle est un **en-tête** ou un **pied de page**. |
| **Afficher sur** | Définit les pages concernées (par défaut **Tout le site**). On peut ajouter des **règles d'affichage** ou des **règles d'exclusion**. |
| **Rôles utilisateurs** | Limite l'affichage à certains types d'utilisateurs (par défaut **Toutes**). |

On peut donc créer **plusieurs en-têtes (ou pieds de page)** et les afficher selon le type de page ou le type d'utilisateur. Par exemple, un en-tête commun à tout le site, et un autre réservé à une page précise, que l'on exclut du premier.

:::tip[Pour modifier le contenu]
Une fois le modèle créé, il s'édite avec Elementor comme n'importe quelle page. Les bases (conteneurs, widgets, styles) sont décrites dans [Bases d'Elementor](/cours/1a/elementor/bases-elementor/).
:::

## 4. Les widgets pour le haut et le bas de page

Dans l'éditeur Elementor d'un en-tête ou d'un pied de page, vous avez accès :

- à **tous les widgets Elementor** habituels ;
- à des **widgets supplémentaires**, spécifiques au haut et au bas de page, regroupés dans la section **Ultimate Addons**.

![Les widgets Ultimate Addons dans l'éditeur Elementor](../../../../assets/s1/menus-uae/10-uae-widgets-header-footer.png)

| Widget | Usage |
|---|---|
| **Logo du site** | Affiche le logo défini dans les réglages du site. |
| **Retina Logo** | Variante du logo prévue pour les écrans à haute définition. |
| **Titre du site** | Affiche le titre du site. |
| **Slogan du site** | Affiche le slogan du site. |
| **Menu de navigation** | Affiche un menu créé dans **Apparence > Menus**. |
| **Recherche** | Ajoute un champ de recherche. |
| **Copyright** | Affiche une mention de droits d'auteur, typiquement dans le pied de page. |
| **Titre de la page** | Affiche le titre de la page en cours. |
| **Breadcrumbs** | Affiche le fil d'Ariane (chemin parcouru pour arriver à la page). |
| **Post Info** | Affiche des informations sur l'article ou la page en cours. |

### Relier le menu WordPress à l'en-tête

Le widget **Menu de navigation** fait le lien entre les deux parties de cette page : c'est lui qui affiche, dans l'en-tête que vous construisez avec Elementor, un menu composé dans **Apparence > Menus**. Une fois le widget placé, vous choisissez dans ses réglages le menu à afficher, puis vous ajustez son apparence (disposition, typographie, couleurs) avec les onglets du panneau Elementor.

Cela permet par exemple de **créer un second menu** dans **Apparence > Menus** (liens légaux, contact…) et de l'afficher dans le **pied de page**, avec ce même widget.

## À retenir

:::note[L'essentiel]
- **WordPress** gère le contenu du menu (**Apparence > Menus**), **Elementor** et UAE gèrent son affichage.
- Un lien personnalisé `#` réserve la place d'une page qui n'existe pas encore.
- L'en-tête et le pied de page sont **communs à tout le site** : on les construit dans un modèle UAE, pas dans une page.
- Le widget **Menu de navigation** affiche, dans ce modèle, un menu créé dans WordPress.
:::

:::caution[Les pièges]
- Oublier de cliquer sur **Enregistrer le menu**.
- Chercher une page en brouillon dans la liste : seules les pages **publiées** sont proposées.
- Laisser cochée **Ajouter automatiquement les pages de premier niveau** : chaque nouvelle page s'ajoute au menu sans que vous le décidiez.
:::
