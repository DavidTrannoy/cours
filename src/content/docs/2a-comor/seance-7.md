---
title: "Séance 7 · Le responsive"
description: "Adapter la page d'accueil, l'en-tête et le pied de page du portfolio à la tablette et au téléphone, puis les tester sur un vrai appareil."
objectifs:
- Comprendre comment les réglages passent de l'ordinateur à la tablette, puis au mobile
- Adapter d'abord les classes, puis chaque ligne de la page
- Mettre en place un menu utilisable sur téléphone
- Repérer et corriger les défauts d'affichage courants
duree: 2 h
prerequis:
- "Votre page d'accueil intégrée ([Séance 6](/cours/2a-comor/seance-6/))"
- "La version mobile de votre wireframe ([Séance 5](/cours/2a-comor/seance-5/))"
- "[Le responsive](/cours/boite-a-outils/mise-en-page/responsive/)"
livrable: "Page d'accueil, en-tête et pied de page adaptés à la tablette et au mobile, en fin de séance"
sidebar:
  label: "Séance 7 · Le responsive"
  order: 7
---

Votre page d'accueil est prête sur ordinateur. Or un recruteur qui reçoit votre candidature par e-mail ouvre souvent votre portfolio **depuis son téléphone**. Cette séance est entièrement consacrée à l'adaptation de votre site aux petits écrans.

Vous travaillez sur la **page d'accueil**, l'**en-tête** et le **pied de page**. Les pages que vous construirez ensuite profiteront de ce travail, car elles utilisent les mêmes classes.

## 1. Le principe

La fiche [Le responsive](/cours/boite-a-outils/mise-en-page/responsive/) détaille la méthode et les réglages. Retenez trois idées :

- Elementor distingue **trois modes** : ordinateur, tablette (1024 px ou moins) et mobile (767 px ou moins).
- Les réglages **descendent** : la tablette hérite de l'ordinateur, et le mobile hérite de la tablette.
- Sur tablette et mobile, on ne modifie donc **que ce qui pose problème**.

:::caution[Regardez le mode actif avant chaque réglage]
C'est l'erreur la plus fréquente : on croit modifier le mobile, et on dérègle la version ordinateur. Vérifiez le mode dans la barre du haut **avant** de toucher à un réglage.
:::

## 2. Travailler dans le bon ordre

| Ordre | Ce qu'on adapte | Pourquoi |
|---|---|---|
| **1** | Les **classes** (titres, sections) | Un seul réglage corrige tout le site |
| **2** | L'**en-tête** et le **pied de page** | Ils sont présents sur toutes les pages |
| **3** | Les **lignes** de la page, de haut en bas | Il ne reste que les cas particuliers |

À chaque fois, réglez d'abord la **tablette**, puis le **mobile**.

## 3. Diagnostiquer un problème

| Ce que vous voyez | La cause probable | Que faire |
|---|---|---|
| Des colonnes écrasées | Les blocs sont restés côte à côte | Passer la **Direction** du Flexbox en **colonne** |
| L'image passe après le texte, ou l'inverse | L'ordre d'empilement ne convient pas | Choisir **colonne inversée** |
| Un titre énorme, coupé ou sur cinq lignes | La taille prévue pour l'ordinateur | Réduire la taille de police **dans la classe** |
| De grands vides entre les lignes | Les marges internes de l'ordinateur | Les réduire **dans la classe** `section` |
| Le texte touche le bord de l'écran | La section n'a plus de marge sur les côtés | Remettre une marge interne à gauche et à droite |
| Il y a un scroll **horizontal !** | Un élément est plus large que l'écran | Chercher une **largeur fixe** en pixels, une image sans précision de taille et la forcer à 100 % max |
| Le visage est coupé sur une photo de fond | L'image est recadrée | Changer les **paramètres** de l'arrière-plan |
| Un bouton difficile à toucher | Il est trop petit, ou collé à un autre | Augmenter sa marge interne, et l'espace autour |

## 4. Mise en pratique

### Étape 1 : faire le constat

1. Ouvrez votre page d'accueil publiée sur votre **téléphone**.
2. Parcourez-la de haut en bas, et **notez tout ce qui gêne**, sans rien corriger. Aidez-vous du tableau ci-dessus.
3. Comparez avec la **version mobile de votre wireframe** : les blocs sont-ils dans l'ordre prévu ?

### Étape 2 : adapter les classes

Dans Elementor, en mode **Tablette** puis **Mobile** :

1. **`titre-section`**, et la classe de votre accroche si vous en avez une : réduisez la taille de police.
2. **`section`** : réduisez les marges internes en haut et en bas, et gardez une marge sur les côtés.
3. **`texte`** : vérifiez la taille. Elle ne descend pas **sous 16 px**.

Parcourez de nouveau la page : une bonne partie de votre liste devrait être réglée.

### Étape 3 : l'en-tête, le menu et le pied de page

Ouvrez votre **en-tête** et votre **pied de page** depuis UAE : ils ne se modifient pas dans la page.

1. **Le menu** : affichez le bouton **☰** sur mobile, avec le widget Menu de navigation d'UAE. Pour un résultat plus abouti, utilisez l'extension **Responsive Menu** (voir [Le menu sur mobile](/cours/boite-a-outils/mise-en-page/responsive/#5-le-menu-sur-mobile)).
2. **L'en-tête** : votre nom et le bouton ☰ tiennent **sur une seule ligne**.
3. **Le pied de page** : les colonnes s'empilent.

### Étape 4 : adapter la page, ligne par ligne

Descendez la page ligne par ligne, d'abord en mode Tablette, puis en mode Mobile :

1. **Empilez** les colonnes. Une grille de trois projets peut passer à deux colonnes sur tablette, puis à une seule sur mobile.
2. Vérifiez l'**ordre** des blocs : votre accroche doit être visible sans faire défiler la page.
3. Vérifiez les **images** : ni déformées, ni mal recadrées.

Revenez en mode **Ordinateur** à la fin : rien ne doit avoir bougé.

### Étape 5 : tester pour de vrai

1. Dans le navigateur, sur la page publiée : **F12**, puis **Ctrl + Maj + M**. Faites varier la largeur lentement, pour voir **à quel moment** la page se dégrade.
2. Sur votre **téléphone** : reprenez votre liste de l'étape 1, et cochez ce qui est réglé.
3. **Échangez vos téléphones** avec votre voisin si vos modèles sont différents.

:::tip[Vous ne voyez pas vos modifications ?]
Votre téléphone affiche peut-être une ancienne version de la page. Ouvrez-la dans un onglet de **navigation privée**.
:::

## À retenir

:::note[L'essentiel]
- On règle l'ordinateur, puis la tablette, puis le mobile : chaque mode **hérite** du précédent.
- On commence par les **classes**, puis l'en-tête et le pied de page, puis les lignes.
- On ne modifie **que ce qui pose problème**.
- Le seul test fiable est celui d'un **vrai téléphone**.
:::

:::caution[Les pièges]
- Modifier la version ordinateur en croyant être en mode mobile.
- Corriger les titres un par un, au lieu de modifier leur classe.
- Masquer un contenu important parce qu'il est difficile à placer.
- Passer directement au mobile, et oublier la tablette.
:::

## Objectifs à la fin de la séance

- [ ] Mes classes ont des réglages adaptés à la tablette et au mobile.
- [ ] Le menu s'ouvre, se ferme et mène aux bonnes pages sur téléphone.
- [ ] Ma page d'accueil est lisible sur tablette et sur mobile, sans défilement horizontal.
- [ ] La version ordinateur n'a pas bougé.
- [ ] J'ai vérifié le résultat sur un vrai téléphone.

:::note[Livrable]
- **En fin de séance** : votre **page d'accueil**, avec l'en-tête et le pied de page, adaptée à la tablette et au mobile.
- **Pour la séance 8** : commencez vos **pages projets**, avec la fiche [Structurer une page projet](/cours/boite-a-outils/conception/page-projet/). Rassemblez aussi vos textes, vos images et votre CV en PDF.
:::
