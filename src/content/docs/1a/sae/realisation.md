---
title: Réalisation
description: Intégrer la maquette dans WordPress avec Hello Elementor et Elementor, puis publier le site.
prerequis:
- "[Installation de WordPress](/cours/boite-a-outils/hebergement-infomaniak/installation-wordpress/)"
- "[Structure & Elementor](/cours/1a/elementor/)"
livrable: Site WordPress publié (page d'accueil + 2 pages minimum), adresse déposée dans le tableur
sidebar:
  order: 5
---

Créez un nouveau site dans votre hébergement Infomaniak en effectuant une nouvelle installation de WordPress (voir [Installation de WordPress](/cours/boite-a-outils/hebergement-infomaniak/installation-wordpress/)) sur le sous-domaine `sae.prenom-nom.fr` (vos prénom et nom dans cet ordre, en minuscules et sans accents, par exemple `sae.helene-leveque.fr`) pour y créer votre site tel qu'il a été conçu dans votre maquette.

## Le thème à utiliser : Hello Elementor

**Thème à utiliser : Hello Elementor.** C'est le thème officiel d'Elementor : volontairement minimaliste, il ne contient quasiment aucun style par défaut, pour laisser Elementor gérer entièrement la mise en page sans conflit ni surcharge inutile.

:::tip[Pourquoi Hello Elementor ?]
Un thème "vide" évite les mauvaises surprises (styles imposés qui entrent en conflit avec vos choix de maquette). Toute la mise en page, les couleurs et les polices seront gérées dans Elementor, avec des **variables** et des **classes** qui reprennent les choix de votre maquette.
:::

Installez ensuite l'extension **Elementor** (gratuite) pour construire vos pages. Tout ce dont vous avez besoin est dans la partie [Structure & Elementor](/cours/1a/elementor/) :

- [Bases d'Elementor](/cours/1a/elementor/bases-elementor/) : installation, interface, conteneurs et widgets ;
- [Mise en page avec Elementor V4](/cours/1a/elementor/mise-en-page-elementor/) : variables, classes, états et responsive ;
- [Construire une page en lignes](/cours/boite-a-outils/mise-en-page/construire-une-page/) : la structure section + conteneur de chaque ligne ;
- [Menus, thèmes & widgets](/cours/1a/elementor/menus-themes-widgets/) : le menu, l'en-tête et le pied de page ;
- les exemples pas à pas : [zone hero](/cours/1a/elementor/exemple-zone-hero/), [en-tête](/cours/1a/elementor/exemple-en-tete/) et [pied de page](/cours/1a/elementor/exemple-pied-de-page/).

N'hésitez pas à demander de l'aide en TD si vous êtes bloqué·e.

## Points de vigilance

Attention, le site ne devra pas être indexé par les moteurs de recherche (cf. Admin WordPress > Réglages > Lecture).

Le pied de page devra obligatoirement contenir la mention : *« Site réalisé dans le cadre d'un projet pédagogique. Images et textes non contractuels. »*

## Pages attendues

Il faudra, en plus de la page d'accueil, réaliser 2 autres pages (au minimum), dans lesquelles vous préciserez des points techniques, des avantages concurrentiels, ou d'autres éléments qui vous semblent intéressants à développer. Bien que n'ayant pas été conçues explicitement via une maquette, ces pages devront respecter la charte graphique définie, et être accessibles via un menu. Leurs contenus pourront être produits par une IA ou paraphraser des contenus existants.

## À retenir

:::note[L'essentiel]
- Un nouveau WordPress sur `sae.prenom-nom.fr` (prénom puis nom, en minuscules et sans accents), avec le thème **Hello Elementor**.
- La page d'accueil reprend votre maquette ; les 2 pages supplémentaires respectent la même charte et sont accessibles par le menu.
- Couleurs et polices passent par des **variables** et des **classes** Elementor.
:::

:::caution[Les pièges]
- Décocher la case qui demande aux moteurs de ne pas indexer le site (*Réglages > Lecture*) : elle doit rester cochée.
- Oublier la mention obligatoire dans le pied de page.
- Ajouter de faux boutons « Ajouter au panier » : ce n'est pas un site e-commerce.
:::

## Livrable

:::note[Livrable]
- Le site publié : la page d'accueil et au moins 2 autres pages, accessibles par un menu.
- **Dépôt** : l'adresse du site, dans la colonne correspondante du tableur partagé (liens dans [Planning](/cours/1a/sae/planning/), avec la date limite).
:::
