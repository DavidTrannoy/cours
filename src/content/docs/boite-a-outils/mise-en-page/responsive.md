---
title: Le responsive
description: "Adapter une page à toutes les tailles d'écran avec Elementor V4 : points de rupture, cascade, réglages à modifier et tests."
prerequis:
- "[Construire une page en lignes](/cours/boite-a-outils/mise-en-page/construire-une-page/) : section + conteneur"
sidebar:
  label: Le responsive
  order: 4
---

Un site **responsive** s'adapte à la taille de l'écran qui l'affiche : ordinateur, tablette ou téléphone. Il n'y a qu'un seul site, et ce sont ses réglages qui changent selon la largeur disponible.

C'est indispensable : aujourd'hui, la majorité des visites se font sur téléphone. Un recruteur, un client ou un visiteur découvre souvent votre site sur mobile en premier.

## 1. Les trois tailles d'écran (points de rupture)

Elementor distingue trois modes. On passe de l'un à l'autre à des largeurs précises, appelées **points de rupture** (*breakpoints*) :

| Mode | Largeur de l'écran | Exemples |
|---|---|---|
| **Ordinateur** | plus de 1024 px | ordinateur portable, écran de bureau |
| **Tablette** | de 768 à 1024 px | tablette, petit portable |
| **Mobile** | 767 px ou moins | téléphone |

:::note[Des valeurs réglables]
Ce sont les valeurs par défaut. Elles se modifient dans les réglages du site (**Mise en page** > **Points de rupture**, *Layout > Breakpoints*), mais il est rarement utile d'y toucher.
:::

## 2. Le principe : la cascade

On règle d'abord la page **pour l'ordinateur**. Les tablettes et les téléphones **héritent** de ces réglages. Dans les modes Tablette et Mobile, on ne modifie ensuite **que ce qui doit changer**.

![Les réglages descendent de l'ordinateur vers la tablette, puis vers le mobile, qui peut les remplacer](../../../../assets/s1/elementor-v4/06-responsive-cascade.svg)

Un réglage fait en mode Mobile ne touche pas la version ordinateur. À l'inverse, si vous modifiez la version ordinateur, la modification descend vers la tablette et le mobile, sauf pour les réglages que vous y avez déjà remplacés.

## 3. Dans Elementor (V4)

1. Dans la barre du haut de l'éditeur, cliquez sur l'icône du **mode responsive** (*Responsive Mode*), puis choisissez **Tablette** ou **Mobile**. La page s'affiche à la largeur de l'appareil.
2. Sélectionnez l'élément à adapter et modifiez son réglage dans l'onglet **Style**. Avec l'éditeur V4, **tous** les réglages de style peuvent être modifiés par appareil.
3. Une **pastille de couleur** signale un réglage remplacé : elle affiche la valeur de l'ordinateur, barrée.
4. Revenez en mode **Ordinateur** pour vérifier que rien n'a bougé.

:::tip[Réglez la classe, pas l'élément]
Si un style vient d'une **classe** (par exemple la classe des titres), adaptez la classe en mode Mobile : tous les titres suivront d'un coup. C'est l'intérêt des [variables et des classes](/cours/boite-a-outils/mise-en-page/variables-classes/).
:::

## 4. Ce qu'on adapte le plus souvent

Bonne nouvelle : avec la méthode [section + conteneur](/cours/boite-a-outils/mise-en-page/construire-une-page/), une bonne partie du travail est déjà faite. Le conteneur de **1500 px maximum** se rétrécit tout seul, et la marge interne de la section empêche le texte de toucher le bord de l'écran.

Il reste en général quatre types de réglages.

### Empiler les colonnes

Sur un téléphone, deux blocs côte à côte deviennent trop étroits. On les **empile** : dans le Flexbox qui les contient, passez la **Direction** de **ligne** (*Row*) à **colonne** (*Column*) en mode Mobile.

![La même section sur ordinateur (texte et image côte à côte) et sur mobile (texte puis image, l'un sous l'autre)](../../../../assets/boite-a-outils/responsive/01-colonnes-empilees.png)

Pour que l'image passe **au-dessus** du texte sur mobile, choisissez la direction **colonne inversée** (*Column reverse*).

### Réduire les grandes tailles

Un titre de 64 px sur ordinateur occupe tout l'écran d'un téléphone. En mode Mobile, réduisez :

- la **taille de police** des grands titres (souvent d'un tiers environ) ;
- les **espacements** : marges internes des sections et espaces entre les éléments (**Écart**, *Gaps*).

Le texte courant, lui, ne descend jamais **sous 16 px**.

### Masquer le superflu

Un élément décoratif ou secondaire peut disparaître sur mobile : en mode Mobile, réglez **Affichage** (*Display*) sur **Aucun** (*None*). Il reste visible sur ordinateur.

N'en abusez pas : un contenu masqué sur mobile est un contenu que la majorité de vos visiteurs ne verra pas.

### Recadrer les images de fond

Sur un écran étroit et haut, une image de fond panoramique est fortement recadrée : le sujet peut sortir du cadre. En mode Mobile, ajustez la **position** de l'arrière-plan pour garder le sujet visible.

## 5. Le menu sur mobile

Sur un téléphone, les liens du menu ne tiennent pas sur une ligne : ils sont remplacés par un bouton **☰** (le menu « hamburger ») qui ouvre la liste des pages.

- **La solution simple** : le bouton ☰ du widget **Menu de navigation** d'UAE. Dans son onglet **Contenu**, réglez le **Point de rupture** sur **Mobile** : sous 767 px, les liens sont remplacés par le bouton. Réglez aussi l'alignement du bouton et la couleur de l'icône (voir [En-tête, pied de page & menus](/cours/boite-a-outils/mise-en-page/en-tete-pied-menus/)).
- **La solution plus aboutie** : l'extension gratuite **Responsive Menu**, qui génère un menu pensé pour les petits écrans (panneau qui glisse, sous-menus dépliables, grande zone de clic). Elle demande plus de réglages, mais donne un résultat plus professionnel.

## 6. Tester

L'aperçu d'Elementor ne suffit pas. Testez votre page de trois façons :

1. **Dans l'éditeur**, avec le mode responsive, pendant que vous travaillez.
2. **Dans le navigateur**, sur la page publiée : ouvrez les outils de développement (**F12**), puis activez la **barre d'outils des appareils** (*Ctrl + Maj + M*). Choisissez un modèle de téléphone, ou faites varier la largeur à la souris pour voir la page s'adapter.
3. **Sur un vrai téléphone** : c'est le seul moyen de vérifier la lisibilité et la navigation au doigt.

Pour chaque page, vérifiez :

- [ ] aucune barre de défilement horizontale : rien ne déborde à droite ;
- [ ] les textes sont lisibles sans zoomer ;
- [ ] les titres et les chiffres ne se coupent pas en plein mot ;
- [ ] les boutons et les liens sont assez grands pour être touchés au doigt ;
- [ ] les images ne sont ni déformées ni recadrées au mauvais endroit ;
- [ ] le menu s'ouvre, se ferme, et mène aux bonnes pages.

## À retenir

:::note[L'essentiel]
- Un site **responsive** s'adapte à la largeur de l'écran : **ordinateur**, **tablette** (1024 px ou moins), **mobile** (767 px ou moins).
- On règle d'abord pour l'**ordinateur** ; tablette et mobile **héritent**, et on n'y modifie que ce qui doit changer.
- Les réglages les plus courants : **empiler** les colonnes (Direction : colonne), **réduire** les titres et les espacements, **masquer** le superflu, **recadrer** les images de fond.
- On teste dans l'éditeur, dans le navigateur (**F12**) **et** sur un vrai téléphone.
:::

:::caution[Les pièges]
- Modifier un réglage en mode Ordinateur en croyant être en mode Mobile : vérifiez toujours le mode actif dans la barre du haut.
- Utiliser des largeurs fixes en pixels pour les blocs : préférez une largeur maximale, comme le conteneur de 1500 px.
- Justifier le texte : sur une colonne étroite, cela crée de grands blancs entre les mots. Alignez-le à gauche.
- Se contenter de l'aperçu d'Elementor sans tester la page publiée sur un téléphone.
:::
