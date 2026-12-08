---
title: Images pour le web
description: "Préparer ses images avant de les importer dans WordPress : format, dimensions, poids, nom de fichier, texte alternatif et droits."
sidebar:
  label: Images pour le web
  order: 1
---

Les images représentent souvent la plus grosse partie du poids d'une page. Une photo importée telle qu'elle sort d'un appareil ou d'une banque d'images peut peser 5 Mo : la page met plusieurs secondes à s'afficher, surtout sur un téléphone en 4G, et le visiteur s'en va.

Une image se **prépare avant** d'être importée dans la médiathèque. Cette fiche donne la méthode, dans l'ordre.

## 1. Choisir le bon format

| Format | Pour quoi | À savoir |
|---|---|---|
| **WebP** | Photos et illustrations : **le format à privilégier** | Plus léger que le JPEG à qualité égale, gère la transparence. Lu par tous les navigateurs récents. |
| **JPEG** (.jpg) | Photos | Le format historique des photos. Pas de transparence. |
| **PNG** | Logos, captures d'écran, images avec transparence | Net sur les aplats et le texte, mais lourd pour une photo. |
| **SVG** | Logos et icônes vectoriels | Net à toutes les tailles. WordPress le refuse par défaut, pour des raisons de sécurité. |

:::caution[Pas de PNG pour une photo]
Une photo enregistrée en PNG pèse souvent 5 à 10 fois plus lourd qu'en WebP ou en JPEG, sans différence visible.
:::

## 2. Redimensionner

Une image n'a pas besoin d'être plus large que la place qu'elle occupe à l'écran. Avec un [conteneur de 1500 px](/cours/boite-a-outils/mise-en-page/construire-une-page/), quelques repères suffisent :

| Usage | Largeur conseillée |
|---|---|
| Image de fond pleine largeur (hero) | **1920 px** |
| Image dans une colonne sur deux | **1000 px** environ |
| Vignette, carte de projet | **600 à 800 px** |
| Logo | **2 fois** sa taille d'affichage (320 px pour un logo affiché à 160 px), pour rester net sur les écrans haute définition |

:::note[Ce que fait WordPress]
À l'import, WordPress crée automatiquement plusieurs versions plus petites de chaque image (miniature, moyenne, grande) et sert la plus adaptée selon l'écran. Il réduit aussi à **2560 px** les images plus grandes. Ça ne remplace pas votre préparation : le fichier d'origine reste stocké, et le poids n'est pas optimisé.
:::

## 3. Recadrer et harmoniser

- **Recadrez** pour garder le sujet : on enlève ce qui ne sert pas, et on centre l'attention.
- **Harmonisez les proportions** d'une même série : toutes les cartes de projet en 4/3, toutes les images de bannière en 16/9… Une grille d'images aux formats mélangés paraît désordonnée.

Dans Elementor V4, la section **Taille** d'une image propose les réglages **Aspect ratio** (les proportions) et **Object fit** (*Cover* remplit le cadre en rognant). Pratique pour harmoniser, mais l'image doit tout de même être préparée.

## 4. Compresser

Compresser, c'est réduire le poids du fichier en acceptant une perte de qualité **invisible à l'œil**.

| Outil | Usage |
|---|---|
| [Squoosh](https://squoosh.app/) | Gratuit, dans le navigateur. Redimensionne, convertit en WebP et compare avant / après. |
| [TinyPNG](https://tinypng.com/) | Gratuit, dans le navigateur. Compresse plusieurs images d'un coup (WebP, PNG, JPEG). |
| Photoshop, Affinity… | **Exporter** (et non *Enregistrer*), en réglant la qualité et les dimensions. |

Des repères de poids à viser :

| Image | Poids maximum |
|---|---|
| Image de fond pleine largeur | **300 Ko** |
| Autres images | **150 Ko** |
| Logo | **30 Ko** |

:::tip[Le bon réglage de qualité]
Dans Squoosh, une qualité entre **70 et 80** donne en général un bon compromis. Comparez avec le curseur avant / après : si vous ne voyez pas de différence à taille réelle, baissez encore.
:::

## 5. Nommer le fichier

Renommez chaque fichier **avant** de l'importer : le nom apparaît dans l'adresse de l'image, et les moteurs de recherche le lisent.

- en **minuscules**, **sans accents ni espaces**, mots séparés par des **tirets** ;
- un nom qui **décrit l'image**.

| ❌ À éviter | ✅ À préférer |
|---|---|
| `IMG_4521.JPG` | `mont-fuji-lac-kawaguchi.webp` |
| `Capture d’écran 2026-10-12 à 14.32.png` | `portfolio-maquette-accueil.png` |
| `photo finale V3 (2).jpg` | `affiche-festival-2026.webp` |

## 6. Le texte alternatif

Le **texte alternatif** (attribut `alt`) décrit l'image pour ceux qui ne la voient pas : les personnes malvoyantes (lu par les lecteurs d'écran), les moteurs de recherche, et tout le monde si l'image ne se charge pas.

Il se renseigne dans la **médiathèque** de WordPress (champ **Texte alternatif**) : il suit alors l'image partout où elle est utilisée.

- **Décrivez l'information** que l'image apporte, en une phrase courte : *Le mont Fuji enneigé, reflété dans le lac Kawaguchi*.
- Inutile de commencer par « Image de » : le lecteur d'écran annonce déjà qu'il s'agit d'une image.
- Un mot-clé peut y figurer **s'il décrit vraiment l'image**.
- Une image **purement décorative** n'a pas besoin de texte alternatif : laissez le champ vide.

:::note[Les images d'arrière-plan]
Une image placée en arrière-plan d'une section n'a pas de texte alternatif : réservez-la aux images d'ambiance, et faites porter l'information par le texte : un titre qui dit de quoi parle la section. Si l'image est elle-même une information (un produit, un plan, un schéma), placez-la avec un élément **Image**, qui a un texte alternatif.
:::

## 7. Les droits

N'utilisez que des images que vous avez le droit de publier :

- vos propres photos et réalisations (attention au **droit à l'image** des personnes reconnaissables) ;
- des banques d'images gratuites dont la licence autorise l'usage, comme [Unsplash](https://unsplash.com/) ou [Pexels](https://www.pexels.com/) ;
- les visuels fournis par une marque ou un client, avec leur accord.

Une image trouvée sur Google Images n'est **pas** libre de droits.

## À retenir

:::note[L'essentiel]
- Une image se **prépare avant** l'import : format, dimensions, compression, nom.
- **WebP** pour les photos, **PNG** pour les logos et captures, jamais de PNG pour une photo.
- Pas plus large que nécessaire : **1920 px** pour un fond pleine largeur, **1000 px** environ pour une image en colonne.
- Viser **300 Ko** maximum pour un grand fond, **150 Ko** pour les autres images.
- Un **nom de fichier** descriptif, et un **texte alternatif** qui décrit l'information.
:::

:::caution[Les pièges]
- Importer la photo de l'appareil telle quelle (6000 px, 5 Mo).
- Compter sur WordPress ou Elementor pour optimiser à votre place.
- Laisser `IMG_4521.JPG` ou une capture d'écran au nom à rallonge.
- Remplir le texte alternatif d'une liste de mots-clés.
- Prendre une image sur Google Images sans vérifier ses droits.
:::
