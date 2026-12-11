---
title: "Séance 6 · Page d'accueil (1/2)"
description: "Construire la page d'accueil ligne par ligne à partir du wireframe, en commençant par l'accroche."
objectifs:
- Transformer un wireframe en page Elementor
- Écrire une accroche claire
- Construire des lignes avec des espacements réguliers
duree: 1 h 30
prerequis:
- "Le site, sa charte et son en-tête ([Séance 5](/cours/1a-s2/seance-5/))"
- "[Construire une page en lignes](/cours/boite-a-outils/mise-en-page/construire-une-page/)"
- "[Images pour le web](/cours/boite-a-outils/contenus/images-web/)"
sidebar:
  label: "Séance 6 · Page d'accueil (1/2)"
  order: 6
---

Vous avez le plan (le wireframe) et les matériaux (variables et classes). Vous construisez maintenant la **page d'accueil**, pendant deux séances. Aujourd'hui, l'accroche et les premières lignes.

## 1. Du wireframe à Elementor

Ouvrez votre wireframe **à côté** d'Elementor et construisez de haut en bas. Chaque ligne du wireframe devient :

- une **section** pleine largeur, avec la classe `section` et son fond ;
- un **conteneur** à l'intérieur, avec la classe `conteneur`, qui porte le contenu.

Dans le panneau **Structure**, renommez chaque section comme dans votre wireframe : *Accroche*, *Activités*, *Horaires*…

:::tip[Supprimez vos essais]
Les éléments posés à la séance 5 pour créer les classes peuvent être supprimés : les classes, elles, restent.
:::

## 2. Réussir l'accroche

C'est la première chose que l'on voit. Elle doit réussir le **test des 15 secondes** que vous avez fait passer au vieux site.

| Élément | Son rôle |
|---|---|
| **Titre** | Dire ce que fait la structure. C'est le seul **H1** de la page. |
| **Phrase** | Préciser pour qui, ou ce qui la rend différente |
| **Bouton** | Proposer l'**action principale** : appeler, s'inscrire, voir les tarifs… |
| **Image** | Montrer l'activité, pas seulement décorer |

| Accroche faible | Accroche claire |
|---|---|
| « Bienvenue sur notre site » | « Le canoë pour tous, au pied de la citadelle » |
| « Une équipe passionnée à votre écoute » | « Des meubles sur mesure, fabriqués dans le Jura » |

:::caution[Un texte lisible sur une photo]
Si le titre est posé sur une image, ajoutez une **superposition** sombre ou claire entre les deux. Le contraste doit rester suffisant partout où il y a du texte.
:::

## 3. Des espacements réguliers

Choisissez vos valeurs une fois, et gardez-les sur toute la page.

| Espacement | Valeur conseillée |
|---|---|
| Haut et bas d'une section (dans la classe `section`) | 80 à 120 px |
| Gauche et droite d'une section (dans la classe `section`) | 24 px |
| Entre un titre de section et son contenu | 32 à 48 px |
| Entre deux colonnes | 24 à 32 px |

## 4. Les textes et les images

- **Les textes** sont réécrits : aucun copier-coller depuis le site d'origine. Pour une ligne d'accueil, deux ou trois phrases suffisent : le détail ira dans les pages internes.
- **Les images** sont libres de droits ([Unsplash](https://unsplash.com/), [Pexels](https://www.pexels.com/)) ou prises par vous. Redimensionnez-les et compressez-les **avant** de les importer.

## 5. Mise en pratique

Une seule personne à la fois peut modifier la page d'accueil. Répartissez-vous le travail, puis **échangez les rôles** à la moitié de la séance.

- **Personne A** construit dans Elementor : l'accroche, puis les lignes suivantes.
- **Personne B** prépare ce dont A a besoin : les textes réécrits, les images redimensionnées et importées dans la **Médiathèque**.

Avant d'échanger, A **publie** et quitte l'éditeur.

## À retenir

:::note[L'essentiel]
- Une ligne du wireframe = une **section** + un **conteneur**.
- L'accroche dit **quoi**, **pour qui** et **quoi faire ensuite**.
- Les espacements sont **les mêmes** d'une ligne à l'autre.
:::

:::caution[Les pièges]
- Commencer son titre par « Bienvenue ».
- Saisir une couleur à la main au lieu de choisir une variable.
- Importer une photo de plusieurs mégaoctets.
:::

## Objectifs à la fin de la séance

- [ ] L'accroche est construite : titre en H1, phrase, bouton et image.
- [ ] Au moins deux autres lignes suivent le wireframe.
- [ ] Les textes et les images des lignes restantes sont prêts.
- [ ] La page est **publiée**.
