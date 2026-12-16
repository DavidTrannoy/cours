---
title: En-tête, pied de page & menus
description: "Créer les menus dans WordPress, puis construire l'en-tête et le pied de page du site avec Elementor et UAE."
prerequis:
- "[Construire une page en lignes](/cours/boite-a-outils/mise-en-page/construire-une-page/) : section + conteneur"
- "[Variables & classes](/cours/boite-a-outils/mise-en-page/variables-classes/)"
sidebar:
  label: En-tête, pied de page & menus
  order: 3
---

L'en-tête et le pied de page sont les deux zones **communes à toutes les pages** du site. On les construit une seule fois, et elles s'affichent partout. Le menu, lui, se prépare dans WordPress, puis s'affiche dans l'en-tête.

## 1. Trois zones par page

![Haut de page, zone principale et pied de page sur un site existant](../../../../assets/s1/menus-uae/06-header-footer-zones.png)

| Zone | Contenu | Se modifie… |
|---|---|---|
| **En-tête** (*header*) | Logo, menu principal | une fois pour tout le site |
| **Zone principale** | Le contenu propre à la page | page par page, avec Elementor |
| **Pied de page** (*footer*) | Liens utiles, mentions légales, contact, crédits | une fois pour tout le site |

L'en-tête et le pied de page appartiennent au **thème**, pas à la page : on ne les modifie pas en éditant une page. On les construit avec l'extension gratuite **Ultimate Addons for Elementor** (**UAE**).

## 2. Préparer le menu dans WordPress

WordPress gère le **contenu** du menu : quelles pages, dans quel ordre. Elementor gère son **affichage**.

1. **Apparence > Menus**, puis **créez un nouveau menu** et donnez-lui un nom (par exemple `principal`).
2. Dans la colonne de gauche, ouvrez **Pages**, cochez les pages voulues, puis **Ajouter au menu**.
3. Dans **Structure du menu**, fixez l'ordre par glisser-déposer. Un élément décalé vers la droite devient un **sous-élément** (menu déroulant).
4. Cliquez sur **Enregistrer le menu**.

Une page qui n'existe pas encore ? Ajoutez un **lien personnalisé** avec l'URL `#` : il réserve sa place dans le menu, et vous le remplacerez par la vraie page une fois celle-ci publiée.

Pour le pied de page, créez de la même façon un **second menu** (par exemple `pied-de-page` : mentions légales, contact…).

## 3. Créer l'en-tête et le pied de page avec UAE

1. Dans l'administration, menu **UAE**, cliquez sur **Créer un en-tête/pied de page**.
2. Dans **Type de modèle**, choisissez **En-tête** (ou **Pied de page**).
3. Dans **Afficher sur**, laissez **Tout le site**.
4. Publiez, puis cliquez sur **Modifier avec Elementor** : le modèle se construit comme une page.

:::tip[L'en-tête perd ses styles quand vous modifiez une page ?]
Dans l'éditeur Elementor, l'en-tête et le pied de page peuvent s'afficher sans leur mise en forme, alors qu'ils sont corrects sur le site. L'extension [Styles des blocs UAE](/cours/boite-a-outils/mise-en-page/extension-styles-blocs-uae/) corrige cet aperçu.
:::

## 4. La structure de l'en-tête

L'en-tête est une **ligne** comme les autres : une section pleine largeur et un conteneur centré.

| Élément | Type | Réglages clés |
|---|---|---|
| **Section** | Flexbox, balise **Header** | Fond, marges internes ; centre son enfant |
| **Conteneur** | Flexbox, classe `conteneur` | 1500 px maxi ; ses deux zones **côte à côte** |
| **Zone logo** | Bloc Div, 25 % | Le logo (élément **Image**), avec un lien vers l'accueil |
| **Zone menu** | Flexbox, 75 % | Le widget **Menu de navigation**, aligné à droite |

### Le widget Menu de navigation

C'est lui qui affiche, dans l'en-tête, le menu préparé dans WordPress. Deux widgets portent ce nom : prenez celui marqué du badge **UAE**, pas celui de WordPress (le logo W), très limité.

| Réglage (onglet Contenu) | Valeur |
|---|---|
| **Menu** | Le menu créé dans WordPress (`principal`) |
| **Mise en page** | Horizontal |
| **Alignement** | Droite |
| **Point de rupture** | Mobile : sous 767 px, les liens sont remplacés par un bouton **☰** |

Ce widget est un widget **classique** : il n'a pas de champ **Classes**. Sa typographie et ses couleurs se règlent directement dans son onglet **Style**, en reprenant les valeurs de votre charte.

## 5. La structure du pied de page

Le pied de page suit le même principe : une ou deux lignes, chacune faite d'une section et d'un conteneur.

| Ligne | Contenu |
|---|---|
| **Appel à l'action** (facultatif) | Une phrase et un bouton qui invitent à aller plus loin (« Nous contacter », « Voir mes projets »). Il peut aussi devenir un [bloc à part](/cours/boite-a-outils/mise-en-page/reutiliser/#4-un-bloc-en-bas-de-toutes-les-pages), pour ne pas l'afficher sur certaines pages |
| **Pied de page** (balise **Footer**) | Le nom du site, le second menu (widget **Menu de navigation**), les crédits sur leur propre ligne |

:::note[Ce que le pied de page doit contenir]
Un lien vers la page **mentions légales** est obligatoire sur un site public (voir [Mentions légales & RGPD](/cours/boite-a-outils/contenus/mentions-legales-rgpd/)). Pour un exercice, ajoutez la mention demandée dans les consignes.
:::

## 6. Sur mobile

- Dans l'en-tête, le bouton **☰** remplace les liens sous le point de rupture choisi. Vérifiez qu'il s'ouvre, se ferme et mène aux bonnes pages.
- Dans le pied de page, passez la **Direction** des conteneurs en **colonne** pour empiler les éléments.

Le détail des réglages est dans la fiche [Le responsive](/cours/boite-a-outils/mise-en-page/responsive/#5-le-menu-sur-mobile).

## À retenir

:::note[L'essentiel]
- L'en-tête et le pied de page sont **communs à tout le site** : on les construit une fois, dans un modèle **UAE**, pas dans une page.
- **WordPress** gère le contenu du menu (**Apparence > Menus**), le widget **Menu de navigation** l'affiche dans l'en-tête ou le pied de page.
- En-tête et pied de page se construisent comme toute ligne : **section** pleine largeur + **conteneur** de 1500 px.
- Le pied de page contient au minimum un lien vers les **mentions légales**.
:::

:::caution[Les pièges]
- Oublier de cliquer sur **Enregistrer le menu**.
- Prendre le **Menu de navigation** de WordPress au lieu de celui d'**UAE**.
- Chercher une page en brouillon dans la liste : seules les pages **publiées** sont proposées.
- Construire l'en-tête dans chaque page au lieu d'un modèle UAE : la moindre modification devra être refaite partout.
- Laisser **Afficher sur** vide : le modèle ne s'affiche nulle part.
:::
