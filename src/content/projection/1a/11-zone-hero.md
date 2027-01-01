---
title: "Elementor 4 · Exemple : la zone hero"
cours: "1A · S1 PUB"
page: /cours/1a/elementor/exemple-zone-hero/
duree: 10
---

# La zone hero

Elementor · Exemple pas à pas

<aside class="notes">

Le grand bandeau d'une page d'accueil, avec l'éditeur V4. Toutes les étapes sont sur la page : ici, les idées clés avant de pratiquer.

</aside>

---

## Deux conteneurs imbriqués

<div class="colonnes">
<div class="encadre">

**La section**

Le **fond**, la **hauteur**, le centrage. Balise **Section**.

</div>
<div class="encadre">

**Le conteneur**

La **largeur maximale**, le contenu. Classe globale `conteneur`, 1500 px maximum.

</div>
</div>

La classe `conteneur` se **réutilise** dans toutes les sections : tout le site est aligné.

<aside class="notes">

Ne pas nommer la classe container : c'est réservé par Elementor.

</aside>

---

## L'image en arrière-plan

- Une image d'ambiance derrière un texte : en **arrière-plan**, pas dans un widget Image
- **Couvrir**, **aucune répétition**, une **position** choisie
- Un **dégradé** semi-transparent **au-dessus** pour lire le texte
- Une **hauteur minimale**, pas une hauteur fixe

<aside class="notes">

L'arrière-plan fonctionne par couches : la couche du haut de la liste est affichée par-dessus. Image en taille Entier, sinon floue sur grand écran. Un fond n'a pas de texte alternatif : l'information doit être dans le texte.

</aside>

---

## Les pièges

- Le **cadenas** des marges fermé : la même valeur partout
- Le **dégradé sous l'image** : invisible
- Une classe créée, puis la page seulement **en brouillon** : la classe est perdue

<aside class="notes">

Vérifier en mode mobile à la fin.

</aside>

---

## À vous !

Construisez la zone hero en suivant la page pas à pas : section, image, dégradé, conteneur, titre, boutons, **version mobile**.

<aside class="notes">

Passer dans les rangs : vérifier l'ordre des couches et la classe conteneur.

</aside>
