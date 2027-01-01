---
title: "Elementor 5 · Exemple : l'en-tête"
cours: "1A · S1 PUB"
page: /cours/1a/elementor/exemple-en-tete/
duree: 10
---

# L'en-tête

Elementor · Exemple pas à pas

<aside class="notes">

Un en-tête en 1/4 – 3/4 : le logo à gauche, le menu à droite. Étapes détaillées sur la page.

</aside>

---

## La structure

- La section, balise **Header**
- Le conteneur, classe `conteneur` **réutilisée**
- Deux zones en **%** : **25 %** pour le logo, **75 %** pour le menu
- **Aucun écart** entre les deux

<aside class="notes">

25 % + 75 % + un écart dépassent 100 %. Unité en %, pas en PX. Le widget de menu ajoute lui-même la balise nav.

</aside>

---

## Le menu

- Les liens dans un **menu WordPress** : Apparence > Menus
- Le widget **Menu de navigation** d'**UAE** les récupère
- Les couleurs en **Normal**, **Au survol**, **Actif**
- Le **point de rupture** du bouton ☰ sur mobile

<aside class="notes">

Pas le menu de navigation de WordPress, celui d'UAE. Ne pas saisir les liens à la main dans Elementor : chaque modification obligerait à rouvrir toutes les pages. Remplacer les liens # par les vraies pages avant de publier.

</aside>

---

## À vous !

Construisez l'en-tête en suivant la page pas à pas, jusqu'à la **version mobile**.

<aside class="notes">

Vérifier le survol et le bouton ☰.

</aside>
