---
title: "Elementor 2 · Mise en page avec Elementor V4"
cours: "1A · S1 PUB"
page: /cours/1a/elementor/mise-en-page-elementor/
duree: 15
---

# Elementor V4

Elementor · Le style passe par des classes

<aside class="notes">

Le nouvel éditeur. C'est la page de référence pour tout ce qui concerne le style, à garder sous la main.

</aside>

---

## Le principe

<div class="colonnes">
<div class="encadre">

**Éditeur classique**

Trois titres identiques : on règle **trois fois** la police, la couleur, la taille.

</div>
<div class="encadre">

**Éditeur V4**

On définit le style **une fois** dans une **classe**, et on l'applique à tous les titres.

</div>
</div>

Moins de répétitions, un site **cohérent**, des pages plus **légères**.

<aside class="notes">

Comme en CSS. Si le style change, on modifie la classe et tout suit. Les deux éditeurs coexistent sur une même page.

</aside>

---

## Ce qui change

| | Classique | V4 |
|---|---|---|
| **Structure** | Conteneur > Colonne > Widget | Div Block, Flexbox, Grid |
| **Onglets** | Contenu, Style, Avancé | **General** et **Style** |
| **Style** | Réglé sur chaque widget | **Classes** réutilisables |
| **Couleurs, polices** | Globales du site | **Variables** |
| **Responsive** | Certaines options | **Toutes** les options |

<aside class="notes">

L'onglet Style est identique pour tous les éléments, en huit sections : Layout, Spacing, Size, Position, Typography, Background, Border, Effects.

</aside>

---

## Les classes

| | **local** | **Globale** |
|---|---|---|
| **Existe** | Pour chaque élément | Quand vous la créez |
| **S'applique à** | Cet élément seul | Tous ceux qui l'utilisent |
| **Pour** | Les exceptions | Titres, boutons, cartes… |

Des noms selon le **rôle** : `titre-section`, pas `gros-rouge`.

<aside class="notes">

Créer : taper un nom dans le champ Classes. Convertir un style local : trois points, Convert to global class. En cas de conflit, la classe la plus à gauche gagne, et local gagne toujours.

</aside>

---

## États, variables, responsive

- Les **états** : **Hover**, Focus, Active, réglés sur la classe
- Les **variables** : `couleur-principale`, `police-titres`, réutilisées partout
- Le **responsive** : ordinateur, puis tablette, puis mobile, par **héritage**

<aside class="notes">

Un bouton : style normal, puis Hover avec une autre couleur de fond, et une transition. Les variables s'enregistrent tout de suite. Sur mobile : Direction en colonne, titres plus petits, Display None pour masquer.

</aside>

---

## La méthode

1. La **structure** : conteneurs, puis contenu
2. Les **variables** : couleurs, polices
3. Les **classes globales**, qui utilisent les variables
4. Un style **local** pour les exceptions
5. Les **états**, puis **tablette** et **mobile**
6. **Publier**

Pas de bouton **réinitialiser** : Ctrl+Z ou l'historique.

<aside class="notes">

Autres pièges : un lien sur un conteneur rend ses enfants non cliquables, supprimer une classe globale retire le style partout. Exemple en ligne : la page du mont Fuji sur la démo.

</aside>
