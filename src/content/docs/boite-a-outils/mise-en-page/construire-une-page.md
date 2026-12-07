---
title: Construire une page en lignes
description: La notion de layout, la construction d'une page en lignes, et le duo section pleine largeur + conteneur centré de 1500 px.
sidebar:
  label: Construire une page (layout)
  order: 1
---

Le **layout** (la *mise en page*, en français) est l'organisation des zones d'une page : ce qui va où, sur quelle largeur, dans quel ordre. Avant de choisir une couleur ou une police, c'est lui qu'on décide.

Cette fiche résume la méthode utilisée dans tout le cours. Elle s'appuie sur la page de démonstration [Le mont Fuji](https://demo.david-trannoy.fr/le-mont-fuji/).

## 1. Une page se construit par lignes

Une page web se lit de haut en bas : on la construit donc comme une **pile de lignes** horizontales, posées les unes sous les autres. En-tête, zone hero, chiffres clés, présentation, citation… chaque bloc est une ligne.

![La page du mont Fuji découpée en lignes : en-tête, hero, chiffres clés, présentation, citation, histoire](../../../../assets/boite-a-outils/layout/01-page-en-lignes.png)

Chaque ligne est **homogène** :

- elle a **une seule fonction** (accrocher, présenter, rassurer, faire agir…) ;
- elle a **un seul fond** (une couleur ou une image), qui occupe toute la largeur de l'écran ;
- elle a **sa propre structure** à l'intérieur (une colonne, deux colonnes, une grille…).

:::tip[Le rythme de la page]
Changer de ligne, c'est souvent changer de fond : blanc, puis image, puis gris clair, puis couleur… Cette alternance donne du rythme et aide le visiteur à comprendre qu'il passe à une autre idée (voir [Aérer et rythmer la page](/cours/1a/sae/structure/#aérer-et-rythmer-la-page)).
:::

## 2. Une ligne = une section + un conteneur

Chaque ligne est faite de **deux conteneurs imbriqués** :

| | Rôle | Largeur |
|---|---|---|
| **Section** | Porte le **fond** (couleur, image) et les espacements haut et bas | **100 %** de l'écran |
| **Conteneur** | Porte le **contenu** (titres, textes, images, boutons), centré dans la section | **1500 px au maximum** |

![Sur un écran de 1920 px : la section occupe toute la largeur, le conteneur centré fait 1500 px, il reste une marge de chaque côté](../../../../assets/boite-a-outils/layout/02-section-conteneur-1920.png)

Sur un grand écran, il reste donc une **marge** à gauche et à droite du conteneur. Le contenu ne va pas dans ces marges, mais le **fond de la section**, lui, les remplit.

## 3. Pourquoi 1500 px au maximum ?

- **La lecture** : sur un écran de 1920 px ou plus, un contenu étalé sur toute la largeur obligerait l'œil à de longs allers-retours. Recentré, il reste confortable à lire.
- **L'alignement** : toutes les lignes utilisent le même conteneur, donc le contenu commence partout **au même endroit**. Sur la capture de la page en lignes, le logo, le titre du hero, les chiffres clés et les textes sont tous alignés sur le même bord gauche.
- **Les possibilités graphiques** : les marges ne sont pas du vide. Le fond de la section y continue jusqu'au bord de l'écran : une photo (le hero), une couleur franche (la bande rouge), un motif… Le site paraît ample sur un grand écran, sans que la lecture en souffre.

![Une section de contenu : fond gris clair sur toute la largeur, texte et image dans le conteneur de 1500 px](../../../../assets/boite-a-outils/layout/04-section-contenu-1920.png)

### Et sur un écran plus petit ?

**1500 px** est une largeur **maximale**, pas une largeur fixe. Sur un écran plus étroit (ici un ordinateur portable de 1280 px), le conteneur prend simplement toute la place disponible : les marges disparaissent, et rien ne déborde.

![Sur un écran de 1280 px, le conteneur occupe toute la largeur : il n'y a plus de marges](../../../../assets/boite-a-outils/layout/03-section-conteneur-1280.png)

C'est pour cela que la section garde une petite **marge interne** à gauche et à droite (24 px par exemple) : quand l'écran est étroit, le texte ne vient pas se coller au bord.

## 4. Dans Elementor (V4)

Pour chaque ligne de la page :

1. **La section** : glissez un **Flexbox**.
   - Onglet **Général** : **Balise HTML** sur **Section** (ou **Header** / **Footer** pour l'en-tête et le pied de page).
   - Onglet **Style** > **Mise en page** : **Justifier le contenu** sur **Centre**, pour centrer le conteneur.
   - **Espacement** : une marge interne en haut et en bas (l'espace entre les lignes) et environ 24 px à gauche et à droite.
   - **Arrière-plan** : la couleur ou l'image de la ligne.
2. **Le conteneur** : glissez un **Flexbox** **dans** la section, et appliquez-lui la classe globale `conteneur` (**Largeur maxi** : 1500 px). Créez-la une seule fois, puis réutilisez-la dans toutes les lignes.
3. **Le contenu** : placez vos titres, textes, images et boutons **dans le conteneur**, jamais directement dans la section.

:::note[Le pas-à-pas complet]
La création de la classe `conteneur` et le réglage d'une section avec image de fond sont détaillés dans l'[exemple de création pour une zone hero](/cours/1a/elementor/exemple-zone-hero/#3-la-structure--deux-conteneurs-imbriqués). L'[en-tête](/cours/1a/elementor/exemple-en-tete/) et le [pied de page](/cours/1a/elementor/exemple-pied-de-page/) suivent exactement le même principe.
:::

## À retenir

:::note[L'essentiel]
- Le **layout** est l'organisation des zones de la page.
- Une page se construit **par lignes**, de haut en bas ; chaque ligne est **homogène** : une fonction, un fond, une structure.
- Chaque ligne = une **section** pleine largeur (le fond) + un **conteneur** centré de **1500 px maximum** (le contenu).
- Les **marges** d'un grand écran restent libres pour le fond : image, couleur, motif.
- 1500 px est un **maximum** : sur un petit écran, le conteneur prend toute la largeur.
:::
