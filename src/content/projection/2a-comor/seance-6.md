---
title: "Séance 6 · Créer le site du portfolio"
cours: "2A · S4 COMOR"
page: /cours/2a-comor/seance-6/
duree: 15
---

# Créer le site du portfolio

Séance 6 · Du plan à la page d'accueil

<aside class="notes">

Brief, charte, wireframe : le plan est prêt. Aujourd'hui, on construit le site et sa page d'accueil. Tout ce qui a été pratiqué sur la page monument sert ici, mais ce site est le leur et il restera en ligne.

</aside>

---

## Aujourd'hui : cinq étapes

1. **Créer** et configurer le site
2. Créer l'**arborescence** et le menu
3. **Poser la charte** : variables et classes
4. L'**en-tête** et le **pied de page**
5. **Intégrer** la page d'accueil

<div class="encadre">

**Deux semaines de vacances** après cette séance : terminez la page d'accueil avant la séance 7.

</div>

<aside class="notes">

Ils ne finiront probablement pas la page d'accueil aujourd'hui : c'est prévu. La séance 7, sur le responsive, part de cette page.

</aside>

---

## 1. Créer le site

Sur **votre nom de domaine** : un **nouveau site**, distinct de la page monument.

- Thème **Hello Elementor**, extensions **Elementor** et **UAE**
- Supprimer *Bonjour tout le monde !* et la page d'exemple
- **Titre du site** : prénom et nom ; **slogan** : accroche ou métier
- **Permaliens** : Titre de la publication
- **Non indexé** pendant la construction

<aside class="notes">

Renvoyer vers la fiche Installation de WordPress. Supprimer les extensions préinstallées inutiles. N'ajouter une extension de widgets que le jour où le wireframe en a besoin, deux au maximum.

</aside>

---

## 2. Créer l'arborescence

1. Créez **toutes les pages**, même vides, avec leur titre définitif
2. **Réglages > Lecture** : une page statique, votre *Accueil*
3. **Apparence > Menus** : le menu principal, dans l'ordre du wireframe

Les **mentions légales** vont dans le pied de page, pas dans le menu.

<aside class="notes">

Par exemple : Accueil, Projets, À propos, Contact, Mentions légales. Les pages vides seront remplies aux séances suivantes.

</aside>

---

## 3. Poser la charte

**Avant** de construire la moindre ligne :

- les **variables** : `couleur-principale`, `couleur-secondaire`, `couleur-accent`, `couleur-texte`, `police-titres`, `police-texte`
- les **classes** : `section`, `conteneur`, `titre-section`, `texte`, `bouton-principal`
- pour les widgets classiques : **couleurs** et **typographie globales**

<aside class="notes">

Exactement les codes et les polices de la charte de la séance 5. Si on saisit un code couleur à la main dans un widget, c'est qu'il manque une variable, ou qu'on sort de la charte.

</aside>

---

## 4. En-tête et pied de page

Construits avec **UAE**, sur **tout le site** :

| Zone | Ce qu'on y trouve |
|---|---|
| **En-tête** | Prénom et nom en lien vers l'accueil, le menu, éventuellement *Me contacter* |
| **Pied de page** | LinkedIn, lien vers les mentions légales, © nom et année |

Cette fois, le menu mène à de **vraies pages**.

<aside class="notes">

Renvoyer vers la fiche En-tête, pied de page & menus.

</aside>

---

## 5. Intégrer la page d'accueil

Le **wireframe** ouvert à côté d'Elementor, **ligne par ligne** :

- chaque ligne : une **section** et son **conteneur**, nommés dans le Navigateur
- l'**accroche** en **H1**, le seul de la page ; les titres de sections en H2
- les **mêmes espacements** que sur la page monument
- des boutons vers les **vraies pages**, les **vrais textes** du brief

<aside class="notes">

Si une image n'est pas prête, une image provisoire de la bonne proportion, notée pour être remplacée. Le wireframe est un plan, pas un contrat : on peut ajuster, mais la page doit toujours dire qui ils sont et ce qu'ils proposent.

</aside>

---

## Les pièges

- Installer le portfolio sur le site de la page **monument**
- Construire **avant** d'avoir créé les variables et les classes
- Changer de couleurs en cours de route, **sans revenir à la charte**
- Oublier la case de **non-indexation**
- Des **espacements** différents d'une ligne à l'autre

<aside class="notes">

Insister sur la non-indexation : Google indexerait un site à moitié construit.

</aside>

---

## À vous !

À la fin de la séance :

- le site est installé, les **pages** et le **menu** existent
- les **variables** et les **classes** reprennent la charte
- l'**en-tête** et le **pied de page** sont en place
- les **premières lignes** de l'accueil sont intégrées

<div class="encadre alerte">

**Livrable** : l'adresse du portfolio dans le tableur **en fin de séance** ; la page d'accueil intégrée **avant la séance 7**.

</div>

<aside class="notes">

Passer dans les rangs : vérifier d'abord l'installation et les réglages, puis les variables.

</aside>
