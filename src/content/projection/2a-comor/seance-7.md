---
title: "Séance 7 · Le responsive"
cours: "2A · S4 COMOR"
page: /cours/2a-comor/seance-7/
duree: 15
---

# Le responsive

Séance 7 · Le portfolio sur tablette et téléphone

<aside class="notes">

Un recruteur qui reçoit une candidature par e-mail ouvre souvent le portfolio depuis son téléphone. Toute la séance est consacrée aux petits écrans : page d'accueil, en-tête et pied de page.

</aside>

---

## Le principe

- **Trois modes** : ordinateur, tablette (1024 px ou moins), mobile (767 px ou moins)
- Les réglages **descendent** : la tablette hérite de l'ordinateur, le mobile de la tablette
- Sur tablette et mobile, on ne modifie **que ce qui pose problème**

<div class="encadre alerte">

**Regardez le mode actif** avant chaque réglage.

</div>

<aside class="notes">

L'erreur la plus fréquente : croire modifier le mobile et dérégler la version ordinateur. Renvoyer vers la fiche Le responsive.

</aside>

---

## Dans le bon ordre

| Ordre | Ce qu'on adapte | Pourquoi |
|---|---|---|
| **1** | Les **classes** | Un seul réglage corrige tout le site |
| **2** | L'**en-tête** et le **pied de page** | Ils sont sur toutes les pages |
| **3** | Les **lignes**, de haut en bas | Il ne reste que les cas particuliers |

À chaque fois : la **tablette**, puis le **mobile**.

<aside class="notes">

Les pages construites ensuite profiteront de ce travail, puisqu'elles utilisent les mêmes classes.

</aside>

---

## Diagnostiquer

| Ce que vous voyez | Que faire |
|---|---|
| Colonnes écrasées | Direction du Flexbox en **colonne** |
| Image après le texte, ou l'inverse | **Colonne inversée** |
| Titre énorme ou coupé | Réduire la taille **dans la classe** |
| Grands vides entre les lignes | Réduire les marges **dans la classe** `section` |
| Texte collé au bord | Remettre une marge à gauche et à droite |
| Défilement **horizontal** | Chercher une **largeur fixe** en pixels |

<aside class="notes">

Autres cas sur la page de la séance : visage coupé sur une photo de fond (paramètres de l'arrière-plan), bouton trop petit pour le doigt.

</aside>

---

## 1. Faire le constat

1. Ouvrez votre page d'accueil sur votre **téléphone**
2. Notez **tout ce qui gêne**, sans rien corriger
3. Comparez avec la **version mobile** de votre wireframe

<aside class="notes">

La liste servira de fil conducteur, et de vérification à la fin.

</aside>

---

## 2. Adapter les classes

En mode **Tablette**, puis **Mobile** :

- `titre-section` et l'accroche : **réduire** la taille
- `section` : réduire les marges en haut et en bas, **garder** les côtés
- `texte` : jamais **sous 16 px**

Une bonne partie de la liste devrait déjà être réglée.

<aside class="notes">

Leur faire reparcourir la page après cette étape.

</aside>

---

## 3. En-tête, menu, pied de page

Ils s'ouvrent depuis **UAE**, pas dans la page.

- Le **menu** : le bouton **☰** sur mobile
- L'**en-tête** : votre nom et ☰ sur **une seule ligne**
- Le **pied de page** : les colonnes s'empilent

<aside class="notes">

Le widget Menu de navigation d'UAE suffit. Pour un résultat plus abouti, l'extension Responsive Menu, présentée dans la fiche Le responsive.

</aside>

---

## 4. La page, ligne par ligne

- **Empiler** les colonnes : trois projets, puis deux sur tablette, puis un sur mobile
- Vérifier l'**ordre** : l'accroche visible sans faire défiler
- Vérifier les **images** : ni déformées, ni mal recadrées

Revenez en mode **Ordinateur** à la fin : rien ne doit avoir bougé.

<aside class="notes">

Tablette d'abord, puis mobile.

</aside>

---

## 5. Tester pour de vrai

- Dans le navigateur : **F12**, puis **Ctrl + Maj + M**, et faites varier la largeur
- Sur votre **téléphone** : cochez votre liste de départ
- **Échangez vos téléphones** avec votre voisin

<div class="encadre">

**Pas de changement visible ?** Ouvrez la page en **navigation privée**.

</div>

<aside class="notes">

Faire varier la largeur lentement montre à quel moment la page se dégrade. Le seul test fiable reste un vrai téléphone.

</aside>

---

## À vous !

À la fin de la séance :

- les **classes** sont adaptées à la tablette et au mobile
- le **menu** fonctionne sur téléphone
- l'accueil est lisible, **sans défilement horizontal**
- la version **ordinateur** n'a pas bougé

<div class="encadre">

**Pour la séance 8** : commencez vos **pages projets**, rassemblez textes, images et CV en PDF.

</div>

<aside class="notes">

Renvoyer vers la fiche Structurer une page projet pour préparer la séance 8.

</aside>
