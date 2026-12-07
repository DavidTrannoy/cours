---
title: Exemple de création pour une zone hero
description: Construire pas à pas la zone hero d'une page d'accueil avec l'éditeur V4 d'Elementor.
objectifs:
- Structurer une zone en section pleine largeur + conteneur centré
- Placer une image en arrière-plan, assombrie par un dégradé
- Créer et réutiliser la classe globale conteneur
- Adapter la zone au mobile
prerequis:
- '[Mise en page avec Elementor V4](/cours/1a/elementor/mise-en-page-elementor/)'
sidebar:
  order: 4
---

La **zone hero** est le grand bandeau qui ouvre une page d'accueil : une image forte, un titre, une phrase d'accroche et un ou deux boutons. C'est la première chose que voit le visiteur, et souvent la seule s'il ne fait pas défiler la page.

Cette page reprend pas à pas la zone hero d'une page de démonstration consacrée au mont Fuji, construite avec l'**éditeur V4** d'Elementor (voir [Mise en page avec Elementor V4](/cours/1a/elementor/mise-en-page-elementor/)). Le résultat est visible en ligne : [tuto zone hero](https://demo.david-trannoy.fr/tuto-zone-hero/).

![La zone hero terminée, dans l'éditeur Elementor](../../../../assets/s1/zone-hero/14-resultat.png)

## 1. Image de fond ou widget Image ?

Pour placer une photo derrière un texte, on pourrait être tenté d'ajouter un widget **Image** puis de faire passer le texte par-dessus. On ne le fera pas : l'image sera ici l'**arrière-plan du conteneur**.

| | Arrière-plan du conteneur | Widget Image |
|---|---|---|
| **Superposer du texte** | Naturel : le texte est *dans* le conteneur | Il faut passer les éléments en position *Absolute* et gérer les *Z-index* |
| **Remplir toute la zone** | Réglage **Couvrir** : l'image s'adapte à toutes les tailles d'écran | Il faut régler la taille, l'*Object fit*, et suivre en responsive |
| **Assombrir pour la lisibilité** | Une **couche de dégradé** au-dessus de l'image, dans le même réglage | Il faut un élément supplémentaire par-dessus |
| **Texte alternatif** | Aucun : l'image est décorative | Oui : l'image fait partie du contenu |

:::note[Décorative ou informative ?]
Une image d'arrière-plan n'a pas de **texte alternatif** : les moteurs de recherche et les lecteurs d'écran ne la « voient » pas. C'est très bien pour une photo d'ambiance, à condition que **le texte du hero porte l'information** (ici, le titre dit de quoi parle la page). Si l'image elle-même est une information (un produit, un plan, un schéma), utilisez un widget **Image**.
:::

## 2. Ce qu'il vous faut

- une page ouverte avec Elementor ;
- une **image en paysage** dans la médiathèque, d'au moins **1920 px de large** : elle va occuper toute la largeur de l'écran ;
- les textes : un surtitre, un titre, une phrase d'accroche, deux libellés de boutons.

:::tip[Choisir la photo]
Préférez une image dont le sujet est **sur un côté** (ici, le volcan à droite) : le texte se placera de l'autre côté, sur une zone calme du ciel ou de l'eau.
:::

## 3. La structure : deux conteneurs imbriqués

La zone hero repose sur **deux Flexbox, l'un dans l'autre** :

| Conteneur | Rôle | Largeur |
|---|---|---|
| **Hero** (le premier) | Porte l'image de fond, la hauteur et les marges. Il **centre son unique enfant**. | Toute la largeur de l'écran |
| **Conteneur** (le second, à l'intérieur) | Regroupe le texte et les boutons. Il porte la classe globale `conteneur`. | **1500 px au maximum** |

![La structure finale, dans le panneau Structure](../../../../assets/s1/zone-hero/09b-structure.png)

Pourquoi deux niveaux ? Sur un écran très large, l'image doit occuper toute la largeur, mais le texte ne doit pas partir tout à gauche de l'écran. Le premier conteneur s'occupe du **fond**, le second du **contenu** : il limite sa largeur et reste centré. La classe `conteneur` pourra être réutilisée dans toutes les sections du site, pour que les contenus soient tous alignés sur la même largeur.

:::note[Le principe en bref]
Ce duo section pleine largeur + conteneur centré est résumé, captures à l'appui, dans la fiche [Construire une page en lignes](/cours/boite-a-outils/mise-en-page/construire-une-page/).
:::

:::tip[Renommer les éléments]
Dans le panneau **Structure** (icône en haut de l'éditeur), double-cliquez sur le nom d'un élément pour le renommer : *Hero*, *Conteneur*, *Titre H1*… Sur une page longue, on s'y retrouve beaucoup plus vite.
:::

## 4. Ajouter la section Hero

Dans le panneau **Éléments**, glissez un **Flexbox** dans la page. Le panneau affiche aussitôt ses réglages, avec l'onglet **Style** ouvert et une classe **local** déjà présente : c'est elle qui va recevoir nos réglages.

![Le Flexbox ajouté à la page et son onglet Style](../../../../assets/s1/zone-hero/01-flexbox-ajoute.png)

### Lui donner la bonne balise

Dans l'onglet **Général**, réglez la **Balise HTML** sur **Section** : la zone hero est une section de la page à part entière.

![Le choix de la balise HTML Section](../../../../assets/s1/zone-hero/02-balise-section.png)

### Centrer son enfant (Mise en page)

Revenez dans l'onglet **Style** et dépliez **Mise en page** (*Layout*). La section Hero n'aura qu'**un seul enfant**, le Conteneur : son rôle est de le centrer.

| Réglage | Valeur | Pourquoi |
|---|---|---|
| **Direction** | Ligne (flèche vers la droite, réglage par défaut) | |
| **Justifier le contenu** | Centre | Le Conteneur est centré **horizontalement** |
| **Aligner les éléments** | Centre | Le Conteneur est centré **verticalement** dans la hauteur du hero |

![La mise en page de la section Hero](../../../../assets/s1/zone-hero/03-mise-en-page.png)

:::tip[La pastille rose]
Une petite pastille rose apparait à côté de chaque réglage modifié, et à côté du nom de la section repliée. Elle permet de repérer d'un coup d'œil ce qui a été réglé.
:::

### Donner de l'air (Espacement)

Dépliez **Espacement** (*Spacing*). Dans **Marge interne** (*padding*), cliquez sur le **cadenas** pour régler chaque côté séparément :

- **Haut** et **Bas** : 120 px ;
- **Droite** et **Gauche** : 24 px.

![La marge interne réglée côté par côté](../../../../assets/s1/zone-hero/04-espacement.png)

:::caution[Le cadenas]
Tant que le cadenas est fermé, la valeur saisie s'applique **aux quatre côtés**. Pensez à le déverrouiller **avant** de saisir des valeurs différentes.
:::

### Fixer une hauteur minimale (Taille)

Dépliez **Taille** (*Size*) et saisissez **600 px** dans **Hauteur mini**.

![La hauteur minimale du hero](../../../../assets/s1/zone-hero/05-taille.png)

On règle une hauteur **minimale** et pas une hauteur fixe : si le texte est plus long (ou l'écran plus étroit), la section s'agrandit au lieu de couper son contenu.

## 5. Placer l'image en arrière-plan

Dépliez **Arrière-plan** (*Background*), puis cliquez sur le **+** à droite de **Superposition** : vous ajoutez une **couche** d'arrière-plan. Une fenêtre s'ouvre, sur l'onglet **Image**.

![Une première couche d'arrière-plan, de type Image](../../../../assets/s1/zone-hero/06-calque-image.png)

Cliquez sur l'aperçu gris pour ouvrir la médiathèque, choisissez votre photo puis cliquez sur **Insérer**. Réglez ensuite :

| Réglage | Valeur | Rôle |
|---|---|---|
| **Résolution** | Entier | La version de l'image chargée : *Entier* est l'image d'origine. *Grand format* (1024 px) parait flou sur un grand écran. |
| **Position** | Centre milieu | Le point de l'image qui reste visible quand elle est rognée |
| **Répéter** | Aucune répétition (la croix) | Sinon l'image se répète en mosaïque |
| **Taille** | Couvrir (deuxième icône) | L'image remplit toute la section, en rognant si besoin |

![Les réglages de la couche image](../../../../assets/s1/zone-hero/07-image-reglages.png)

:::note[Couvrir ou Contenir ?]
**Couvrir** (*cover*) remplit toute la zone, quitte à rogner l'image : c'est le réglage d'un hero. **Contenir** (*contain*) affiche l'image entière, quitte à laisser des bandes vides.
:::

## 6. Assombrir l'image pour lire le texte

Un texte blanc posé directement sur une photo est souvent illisible. On ajoute donc, **par-dessus l'image**, une seconde couche : un dégradé sombre et semi-transparent.

1. Fermez la fenêtre de l'image, puis cliquez de nouveau sur le **+** de **Superposition**.
2. Dans la nouvelle couche, choisissez l'onglet **Dégradé**.
3. Cliquez sur le **premier point** du dégradé (à gauche) et saisissez la couleur `rgba(16,25,45,0.85)` : un bleu nuit opaque à 85 %.
4. Cliquez sur le **second point** (à droite) et saisissez `rgba(16,25,45,0.1)` : le même bleu, presque transparent.
5. Réglez l'**Angle** sur **90°** : le dégradé va de la gauche vers la droite.

![Le dégradé : sombre à gauche, transparent à droite](../../../../assets/s1/zone-hero/08-degrade.png)

Le côté gauche, où se trouvera le texte, est assombri ; le côté droit laisse voir le volcan.

:::tip[Le canal alpha]
Dans `rgba(16,25,45,0.85)`, les trois premiers nombres sont le rouge, le vert et le bleu (de 0 à 255). Le quatrième est l'**opacité**, de 0 (transparent) à 1 (opaque).
:::

### L'ordre des couches

Une fois la fenêtre fermée, les deux couches apparaissent l'une sous l'autre. **La couche du haut de la liste est affichée par-dessus** : le dégradé doit donc être au-dessus de l'image. Si ce n'est pas le cas, faites glisser les couches pour les réordonner.

![Les deux couches : le dégradé au-dessus de l'image](../../../../assets/s1/zone-hero/09-couches.png)

Renseignez enfin le champ **Couleur** (ici `#1B2A4A`) : c'est la couleur affichée **pendant le chargement de l'image**, ou si elle ne se charge pas. Choisissez une couleur proche de la photo, et sur laquelle le texte reste lisible.

## 7. Le conteneur intérieur

### L'ajouter

Glissez un second **Flexbox** **à l'intérieur** de la section Hero. Vérifiez dans le panneau **Structure** qu'il est bien rangé *sous* le Hero (décalé vers la droite), et non à côté.

### Lui créer une classe globale

Avec ce Flexbox sélectionné, onglet **Style**, cliquez dans le champ **Classes** et tapez le nom de la classe.

:::caution[`container` est un nom réservé]
Elementor refuse le nom `container` : il l'utilise déjà pour ses propres styles. Le message *« Ce nom est réservé et ne peut être utilisé »* apparait. Choisissez un autre nom, par exemple `conteneur`.

![Le message d'erreur pour le nom container](../../../../assets/s1/zone-hero/09c-classe-reservee.png)
:::

Tapez `conteneur`, puis cliquez sur **Create "conteneur"**.

![La création de la classe conteneur](../../../../assets/s1/zone-hero/09d-classe-creer.png)

La classe apparait en **vert** à côté de *local* : c'est elle qui est en cours de modification. Dépliez **Taille** et saisissez **1500 px** dans **Largeur maxi**.

![La largeur maximale réglée dans la classe conteneur](../../../../assets/s1/zone-hero/09e-classe-largeur.png)

On ne met dans la classe **que** ce qui sera commun à tous les conteneurs du site : ici, la largeur maximale. Le reste (direction, alignements) est propre à ce hero et reste dans *local*.

:::caution[Une classe globale n'est enregistrée qu'à la publication]
**Enregistrer le brouillon** (Ctrl+S) enregistre la page, mais **pas** les classes globales. Elles ne sont enregistrées dans le site qu'au moment où vous cliquez sur **Publier** (ou **Mettre à jour**). Si vous quittez l'éditeur avant, la classe est perdue.
:::

### Organiser le contenu

Cliquez sur **local** dans le champ **Classes** pour revenir aux réglages propres à l'élément, puis dépliez **Mise en page** :

| Réglage | Valeur | Pourquoi |
|---|---|---|
| **Direction** | Colonne (flèche vers le bas) | Les éléments s'empilent : surtitre, titre, texte, boutons |
| **Aligner les éléments** | Début | Le texte reste **aligné à gauche** |
| **Écarts** | 24 px | L'espace entre chaque élément |

![La mise en page du Conteneur : classe local sélectionnée, la classe conteneur à côté](../../../../assets/s1/zone-hero/09f-conteneur-mise-en-page.png)

:::caution[En colonne, les axes s'inversent]
Quand la **Direction** passe en **colonne**, *Justifier le contenu* agit sur l'axe **vertical** et *Aligner les éléments* sur l'axe **horizontal**. Les icônes des boutons pivotent d'ailleurs pour vous l'indiquer.
:::

Le Conteneur prend toute la largeur disponible, sans dépasser 1500 px, et c'est la section Hero qui le centre.

## 8. Ajouter le contenu

Glissez maintenant les éléments **dans le Conteneur**, dans cet ordre :

| Élément | Contenu | Style (onglet **Style > Typographie**) |
|---|---|---|
| **Paragraphe** | *Patrimoine mondial de l'UNESCO · Japon* | 13 px, gras, majuscules, espacement des lettres, couleur claire |
| **Titre** (balise **H1**) | *Le mont Fuji, montagne sacrée et symbole du Japon* | 64 px, gras, interligne 1.1, blanc |
| **Paragraphe** | La phrase d'accroche | 19 px, gris très clair |
| **Flexbox** | Contient les deux boutons | Direction ligne, écart 14 px, retour à la ligne |
| **Bouton** × 2 | *Découvrir son histoire*, *Préparer son ascension* | Voir plus bas |

![Le surtitre : un Paragraphe glissé dans le Conteneur](../../../../assets/s1/zone-hero/10-paragraphe.png)

### Le titre

Dans l'onglet **Général** du titre, réglez l'**Étiquette** sur **H1** : c'est le titre principal de la page, il ne doit y en avoir **qu'un seul**.

![Le titre et son étiquette H1](../../../../assets/s1/zone-hero/11-titre-h1.png)

Dans **Style > Typographie**, réglez la taille, l'épaisseur et la couleur. Dans **Taille**, une **Largeur maxi** de 760 px évite que le titre s'étale sur toute la largeur d'un grand écran.

![La typographie du titre](../../../../assets/s1/zone-hero/12-titre-typo.png)

:::caution[Contraste]
Vérifiez que le texte reste lisible **partout** sur l'image, y compris sur les zones claires. Si ce n'est pas le cas, renforcez l'opacité du premier point du dégradé plutôt que de changer de photo.
:::

### Les boutons

Les deux boutons sont dans leur propre **Flexbox** (direction **ligne**, écart 14 px, **Retour à la ligne** activé), pour qu'ils se placent côte à côte puis passent l'un sous l'autre sur un petit écran.

- Le **bouton principal** a un fond plein (le rouge vermillon `#B83A24`).
- Le **bouton secondaire** a un fond transparent et une **bordure** blanche de 1 px : il est visible, mais moins appuyé.

Pour chacun, réglez l'état **Hover** (voir [les états](/cours/1a/elementor/mise-en-page-elementor/#7-les-états--survol-focus-actif)) : un fond un peu plus sombre pour le premier, légèrement blanc pour le second.

![Les réglages du bouton principal](../../../../assets/s1/zone-hero/13-bouton.png)

## 9. Adapter au mobile

Passez en mode **Mobile** avec l'icône de téléphone, dans la barre du haut. Seules les valeurs à changer sont à saisir, les autres sont héritées de l'ordinateur :

| Élément | Réglage | Ordinateur | Mobile |
|---|---|---|---|
| Section Hero | Marge interne haut / bas | 120 px | 80 px |
| Section Hero | Marge interne droite / gauche | 24 px | 20 px |
| Section Hero | Hauteur mini | 600 px | 520 px |
| Titre | Taille de police | 64 px | 36 px |
| Paragraphe d'accroche | Taille de police | 19 px | 17 px |

![La zone hero en mode Mobile : le titre passe à 36 px](../../../../assets/s1/zone-hero/13b-mobile.png)

:::tip[Repérer un réglage propre au mobile]
Quand une valeur a été remplacée pour le mobile, cliquez sur la pastille de couleur du réglage : elle affiche la valeur de l'ordinateur, barrée (voir [le responsive](/cours/1a/elementor/mise-en-page-elementor/#9-le-responsive)).
:::

Avec **Couvrir**, l'image s'adapte toute seule : elle est simplement rognée différemment. Si le sujet disparait sur mobile, changez sa **Position** (par exemple *Centre droite*) **en mode Mobile uniquement**.

## 10. Enregistrer et vérifier

Enregistrez (**Ctrl+S**) et, pour que la classe `conteneur` soit conservée, publiez la page (**Publier**). Prévisualisez ensuite la page avec l'icône en forme d'œil. Vérifiez :

- [ ] le texte est lisible sur toute la largeur de l'image ;
- [ ] la classe `conteneur` existe bien après publication (champ **Classes**, ou icône **Design System** > **Classes**) ;
- [ ] le titre est bien un **H1** (et il n'y en a qu'un sur la page) ;
- [ ] les boutons changent d'apparence au survol ;
- [ ] en mode **Tablette** et **Mobile**, rien ne déborde et les boutons passent à la ligne.

## À retenir

:::note[L'essentiel]
- Deux conteneurs imbriqués : la **section** (fond, hauteur, centrage) et le **conteneur** (largeur maximale, contenu).
- La classe globale `conteneur` (1500 px maxi) se réutilise dans toutes les sections : les contenus du site sont alignés.
- Une image d'ambiance derrière un texte se place en **arrière-plan du conteneur**, pas dans un widget Image.
- L'arrière-plan V4 fonctionne par **couches** : la couche du haut de la liste est affichée par-dessus.
- Un **dégradé semi-transparent** au-dessus de la photo garantit la lisibilité du texte.
- **Couvrir** + **Aucune répétition** + une **position** choisie : l'image remplit la zone à toutes les tailles d'écran.
- Une **hauteur minimale** plutôt qu'une hauteur fixe : le contenu ne sera jamais coupé.
:::

:::caution[Les pièges]
- Le **cadenas** de la marge interne fermé : la même valeur partout.
- L'image en **Grand format** : floue sur un grand écran. Choisissez **Entier**.
- Le nom de classe `container` : réservé par Elementor.
- Une classe globale créée puis la page seulement **enregistrée en brouillon** : la classe n'est pas conservée.
- Le **dégradé sous l'image** dans la liste des couches : il est invisible.
- Un arrière-plan n'a **pas de texte alternatif** : l'information doit être dans le texte.
:::
