---
title: "Elementor 3 · Menus, en-tête et pied de page"
cours: "1A · S1 PUB"
page: /cours/1a/elementor/menus-themes-widgets/
duree: 15
---

# Menus, en-tête, pied de page

Elementor · Circuler sur le site

<aside class="notes">

Le menu se construit en deux temps : WordPress gère son contenu, Elementor et UAE gèrent son affichage.

</aside>

---

## Le menu dans WordPress

**Apparence > Menus** :

1. **Créer** un menu, avec un nom
2. **Ajouter** des pages, cochées à gauche
3. **Glisser-déposer** pour l'ordre, décaler pour un sous-menu
4. **Enregistrer le menu**

<div class="encadre alerte">

Seules les pages **publiées** sont proposées.

</div>

<aside class="notes">

Laisser décochée la case qui ajoute automatiquement les pages de premier niveau.

</aside>

---

## Le lien #

Un **lien personnalisé** avec l'adresse `#` :

- réserve la place d'une page qui **n'existe pas encore**
- sert de parent à un **sous-menu** sans page propre

À remplacer par la **vraie page** avant de publier le site.

<aside class="notes">

Le lien # laisse le visiteur sur la page en cours. Pour le remplacer : supprimer l'élément et ajouter la page, ou changer l'adresse dans l'élément.

</aside>

---

## Trois zones

| Zone | Contenu | Change ? |
|---|---|---|
| **En-tête** | Logo, menu principal | Identique partout |
| **Zone principale** | Le contenu de la page | Change à chaque page |
| **Pied de page** | Mentions légales, liens, contact | Identique partout |

L'en-tête et le pied de page appartiennent au **thème**, pas à la page.

<aside class="notes">

C'est pour cela qu'on ne les modifie pas en éditant une page : il faut UAE.

</aside>

---

## UAE

- **UAE > Créer un en-tête/pied de page** : un modèle construit avec Elementor
- **Afficher sur** : Tout le site, ou des règles
- Le widget **Menu de navigation** affiche un menu de WordPress

<aside class="notes">

D'autres widgets UAE : logo du site, titre, copyright, recherche, fil d'Ariane. Un second menu WordPress peut s'afficher dans le pied de page avec le même widget.

</aside>

---

## À retenir

- **WordPress** : le contenu du menu
- **UAE** : l'en-tête et le pied de page, communs à tout le site
- Le widget **Menu de navigation** fait le lien
- **Enregistrer le menu**, toujours

<aside class="notes">

Ces notions servent directement aux exemples d'en-tête et de pied de page.

</aside>
