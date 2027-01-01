---
title: "Séance 2 · Page monument (1/2)"
cours: "2A · S4 COMOR"
page: /cours/2a-comor/seance-2/
duree: 15
---

# Page monument

Séance 2 · Première partie

<aside class="notes">

Les séances 2 et 3 sont consacrées à une page d'exercice. Elle fait reprendre les bases d'Elementor avant le portfolio. Aujourd'hui : le sujet, ce que la page contient, puis les six étapes de construction.

</aside>

---

## Pourquoi cet exercice ?

- Une **page unique**, sur un monument **au choix**
- Reprendre les **bases d'Elementor** avant le portfolio
- Tout ce que vous mettez en place ici vous servira ensuite : **variables, classes, construction en lignes**

| Quand | Ce qui est noté |
|---|---|
| **Fin de la séance 3** | La page monument |
| **Fin de la séance 4** | Son formulaire de billetterie |

<aside class="notes">

Le brief du portfolio continue en parallèle, en travail personnel, jusqu'à la séance 5.

</aside>

---

## Le sujet

Une page qui donne envie de visiter un monument, et qui pousse à **réserver**.

- Le monument est **au choix**, partout dans le monde
- Il doit avoir une **billetterie**, ou une **expérience réservable** : visite guidée, croisière, point de vue…

<div class="encadre">

**Besoin d'idées ?** L'Alhambra, le Colisée, Chambord, le Mont-Saint-Michel, Pétra, Angkor Vat, le Machu Picchu… La liste complète est sur la page de la séance.

</div>

<aside class="notes">

Vérifier dès maintenant que le monument choisi a bien une billetterie : toute la page mène à la réservation, et la séance 4 porte sur le formulaire de billetterie.

</aside>

---

## Où travailler ?

- Sur votre **sous-domaine de 1re année**
- Une **nouvelle page**, avec le thème **Hello Elementor** et **Elementor** à jour
- Le site reste **non indexé** : *Réglages > Lecture*, la case reste cochée

<div class="encadre">

**Un exemple :** demo.david-trannoy.fr/le-mont-fuji/

C'est un exemple, **pas un modèle** : votre page a sa propre charte, sa propre organisation et ses propres widgets.

</div>

<aside class="notes">

Montrer rapidement la page du mont Fuji dans un autre onglet si le temps le permet. Insister : ne pas la recopier.

</aside>

---

## Ce que la page contient

Au moins **7 lignes**, dans l'ordre que vous voulez :

| Ligne | Contenu |
|---|---|
| **En-tête** | Le nom du monument ou un logo, le menu |
| **Accroche** | Grande image, titre, phrase d'accroche, bouton **Réserver** |
| **Présentation** | Le monument en quelques paragraphes, avec une image |
| **Histoire** | Les grandes dates, les étapes de sa construction |
| **Infos pratiques** | Horaires, accès, tarifs |
| **Appel à l'action** | Une invitation à réserver, avec un bouton |
| **Pied de page** | Liens, crédits, **mention pédagogique** |

<aside class="notes">

La mention du pied de page : « Site réalisé dans le cadre d'un projet pédagogique. Images et textes non contractuels. » Ils peuvent ajouter d'autres lignes : chiffres clés, galerie, avis, FAQ. La séance 3 leur fera découvrir des widgets pour enrichir la page.

</aside>

---

## Aujourd'hui : six étapes

1. **Préparer** les textes et les images
2. **Poser la charte** : variables et classes
3. **Construire** la page ligne par ligne
4. **Soigner** les espacements
5. **En-tête, pied de page** et menu
6. **Boutons** de billetterie

<aside class="notes">

Tout le détail de chaque étape est sur la page de la séance. Ils n'ont pas à tout finir aujourd'hui : la séance 3 continue la page.

</aside>

---

## 1. Préparer les contenus

<div class="colonnes">
<div>

**Les textes**

- Générés par l'**IA**, c'est autorisé ici
- L'exercice porte sur la **construction**, pas la rédaction
- **Vérifiez** horaires et tarifs

</div>
<div>

**Les images**

- **5 à 8** photos libres de droits : Unsplash, Pexels, espace presse
- **Redimensionnées, compressées, renommées** avant l'import

</div>
</div>

<aside class="notes">

Rappel : l'IA est autorisée pour les textes du monument, pas pour le brief du portfolio. Pour les images, renvoyer vers la fiche Images pour le web de la boîte à outils.

</aside>

---

## 2. Poser la charte

<div class="colonnes">
<div>

**Les variables**

- **3 ou 4 couleurs**
- **2 polices**
- Choisies pour l'**ambiance** du monument

</div>
<div>

**Les classes**

- `conteneur` : 1500 px maximum
- `titre-section`, `texte`
- `bouton-principal`, avec son état **Hover**

</div>
</div>

Ensuite, **tout le style** de la page passe par ces variables et ces classes.

<aside class="notes">

C'est ce qui permet de modifier la charte en une fois. C'est aussi un des trois critères de la note.

</aside>

---

## 3. Construire ligne par ligne

<div class="colonnes">
<div>

Chaque ligne, c'est :

- une **section** pleine largeur : le fond
- un **conteneur** centré : le contenu

Construisez de **haut en bas**, en commençant par l'accroche.

</div>
<div>

**Variez les widgets**

Titre, texte, image, bouton, mais aussi icônes, listes, séparateurs, citation, vidéo, carte…

Que des titres et des paragraphes : c'est **monotone**.

</div>
</div>

<aside class="notes">

Renvoyer vers la fiche Construire une page en lignes de la boîte à outils.

</aside>

---

## 4. Soigner les espacements

| Espacement | Sur ordinateur |
|---|---|
| Haut et bas d'une section | **80 à 120 px** |
| Gauche et droite d'une section | **24 px** |
| Entre un titre de section et son contenu | **32 à 48 px** |
| Entre deux colonnes ou deux cartes | **24 à 32 px** |

Les **mêmes valeurs partout** : mettez la marge des sections dans une classe `section`.

<aside class="notes">

Deux sections qui n'ont pas la même marge se remarquent tout de suite. C'est ce qui sépare une page amateur d'une page professionnelle.

</aside>

---

## 5 et 6. En-tête, menu, boutons

<div class="colonnes">
<div>

**En-tête et pied de page**

- Un **menu** WordPress de 4 ou 5 entrées, en **faux liens** `#`
- En-tête et pied de page construits avec **UAE**
- Le menu affiché avec le widget **Menu de navigation**

</div>
<div>

**Les boutons Réserver**

- Au moins **deux** : dans l'accroche et dans l'appel à l'action
- Ils mènent à `#` pour l'instant
- À la séance 4, ils pointeront vers le **formulaire de billetterie**

</div>
</div>

<aside class="notes">

Menu : Apparence > Menus, liens personnalisés avec l'adresse #. Renvoyer vers la fiche En-tête, pied de page & menus.

</aside>

---

## Ce qui sera évalué

À la **fin de la séance 3** :

| Critère | Ce qui est regardé |
|---|---|
| **Construction en lignes** | Section + conteneur de 1500 px, espacements réguliers, widgets variés |
| **Variables et classes** | Couleurs et polices en variables, styles répétés en classes |
| **En-tête, pied de page, menu** | Construits avec UAE, menu qui fonctionne, mention pédagogique |

<aside class="notes">

Les trois critères reprennent les étapes de la séance.

</aside>

---

## À vous !

À la fin de la séance :

- le monument est choisi, textes et images **prêts**
- les **variables** et les **classes** sont créées
- les **premières lignes** sont construites
- l'en-tête, le pied de page et le menu sont **en place**

<div class="encadre alerte">

**Publiez la page** : les classes globales ne sont enregistrées qu'à la publication.

</div>

<aside class="notes">

Lancer le travail et passer dans les rangs. Vérifier en priorité le choix du monument et la création des variables.

</aside>
