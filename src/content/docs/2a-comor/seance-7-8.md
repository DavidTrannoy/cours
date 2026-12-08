---
title: "Séances 7 et 8 · Compléter le portfolio"
description: "Construire les pages projets et À propos, le formulaire de contact et les mentions légales, puis soigner les images, le SEO, le responsive et les finitions."
objectifs:
- Présenter ses projets avec du contexte, son rôle et ses résultats
- Construire la page À propos et le formulaire de contact
- Rédiger les mentions légales et la mention sous le formulaire
- Optimiser les images et le référencement de chaque page
- Adapter toutes les pages au mobile et à la tablette
prerequis:
- "Votre page d'accueil intégrée ([Séance 6](/cours/2a-comor/seance-6/))"
- "[Structurer une page projet](/cours/boite-a-outils/conception/page-projet/)"
livrable: "Portfolio complet, toutes pages intégrées et adaptées au mobile, avant la séance 9"
sidebar:
  label: "Séances 7 et 8 · Compléter le portfolio"
  order: 7
---

Votre page d'accueil est en place. Pendant ces deux séances, vous construisez **toutes les autres pages** de votre portfolio, puis vous le **finalisez** : images, référencement, version mobile. À la fin de la séance 8, votre site doit être complet.

Vous organisez votre temps comme vous le souhaitez, mais l'ordre conseillé est le suivant :

| Séance | Ce que vous faites |
|---|---|
| **7** | Les pages projets et la page Projets, la page À propos, le formulaire de contact |
| **8** | Les mentions légales, les images et le SEO, le responsive, les finitions |

:::note[Une semaine sans séance avant la séance 9]
La séance 9 est consacrée aux vérifications finales et au rendu. Utilisez la semaine sans séance pour **terminer ce qui manque** : à la séance 9, vous ne devriez plus construire de pages.
:::

:::tip[L'IA pour les textes, avec prudence]
L'IA est tolérée en appui de la **rédaction** de vos textes (pages projets, À propos), à condition que le résultat soit maîtrisé. Un texte généré, non relu, plein de généralités, qui ne vous ressemble pas, sera évalué comme un contenu mal rédigé (voir [Ressources & contact](/cours/2a-comor/ressources/)).
:::

## 1. Les pages projets

Présentez **3 à 5 projets**, chacun sur sa propre page. Suivez la fiche [Structurer une page projet](/cours/boite-a-outils/conception/page-projet/) : ce que contient une page projet, et quatre structures possibles (étude de cas, galerie, avant / après, fiche express).

1. Commencez par votre **meilleur projet**, en étude de cas complète.
2. Enregistrez cette page **comme modèle** dans Elementor, et réutilisez-la pour les projets suivants.
3. Construisez la page **Projets** : une grille de cartes de même proportion, une par projet, chacune avec un lien vers sa page.
4. Vérifiez que chaque page projet propose une **suite** : projet suivant, retour aux projets, me contacter.

## 2. La page À propos

C'est la page où le recruteur fait connaissance avec vous. Elle complète votre page d'accueil, sans la répéter.

| Ligne | Contenu |
|---|---|
| **Présentation** | Une photo professionnelle, et quelques phrases : qui vous êtes, ce qui vous anime, ce que vous cherchez |
| **Parcours** | Vos formations et vos expériences principales (stages, emplois, associations), sous forme de frise ou de liste |
| **Compétences** | Vos compétences clés, et les outils que vous maîtrisez |
| **CV** | Un bouton **Télécharger mon CV**, vers votre CV en PDF |
| **Appel à l'action** | Une invitation à vous contacter, avec un bouton |

:::caution[Le CV en PDF]
Importez votre CV dans la **médiathèque** de WordPress, puis copiez son adresse dans le lien du bouton. Nommez le fichier proprement (`cv-prenom-nom.pdf`), et vérifiez qu'il est **à jour** : un CV daté de l'an dernier fait mauvaise impression.
:::

## 3. Le formulaire de contact

Reprenez la méthode de la [Séance 4](/cours/2a-comor/seance-4/), avec **Fluent Forms** et **WP Mail SMTP** : installez les deux extensions sur le site du portfolio.

1. **Le formulaire** : prénom et nom, e-mail, objet (une liste : *Stage*, *Alternance*, *Emploi*, *Autre*), message. Tous obligatoires, sauf l'objet si vous préférez.
2. **Le message de confirmation** à l'écran : *Merci, votre message a bien été envoyé. Je vous réponds rapidement.*
3. **La notification** : l'e-mail qui vous prévient d'un nouveau message. Envoyez-la vers une boîte que vous **consultez vraiment**, pour ne manquer aucune proposition.
4. **WP Mail SMTP** : configurez-le avec votre adresse `hello@prenom-nom.fr`, comme à la séance 4.
5. **La mention sur les données personnelles**, sous le formulaire (voir [Mentions légales & RGPD](/cours/boite-a-outils/contenus/mentions-legales-rgpd/)).
6. **Le test** : envoyez-vous un message depuis le site, et vérifiez que la notification arrive bien.

Intégrez le formulaire dans votre page **Contact**, avec une courte phrase d'invitation, et éventuellement vos autres moyens de contact (LinkedIn).

## 4. Les mentions légales

Rédigez votre page **Mentions légales** en suivant la fiche [Mentions légales & RGPD](/cours/boite-a-outils/contenus/mentions-legales-rgpd/) : éditeur du site, hébergeur, propriété des contenus, données personnelles collectées par le formulaire.

Vérifiez qu'elle est accessible depuis le **pied de page**, sur toutes les pages.

## 5. Les images et le SEO

Reprenez **chaque page** avec deux fiches de la boîte à outils.

**Les images** (voir [Images pour le web](/cours/boite-a-outils/contenus/images-web/)) :

- des images **redimensionnées et compressées** avant import ;
- des **noms de fichiers** explicites (`affiche-festival-benevoles.jpg`, pas `IMG_4521.jpg`) ;
- un **texte alternatif** qui décrit chaque image utile ;
- des visuels dont vous avez les **droits** (vos propres réalisations, ou des images libres).

**Le SEO** (voir [SEO de base](/cours/boite-a-outils/contenus/seo-de-base/)) :

- un **titre SEO** et une **méta description** pour chaque page ;
- **un seul H1** par page, puis des H2 et des H3 dans l'ordre ;
- des **adresses** courtes et lisibles (`/projets/campagne-benevoles/`) ;
- des **liens** entre vos pages : de l'accueil vers les projets, des projets vers le contact.

## 6. Le responsive

Votre portfolio sera souvent ouvert **sur un téléphone** : un recruteur qui reçoit votre candidature par e-mail clique sur le lien depuis son mobile. Passez chaque page en revue en suivant la fiche [Le responsive](/cours/boite-a-outils/mise-en-page/responsive/) :

- les colonnes s'empilent dans un **ordre logique** ;
- les titres ne débordent pas, et les textes restent **lisibles** ;
- les marges internes des sections sont **réduites** sur mobile ;
- le **menu** fonctionne en version mobile ;
- les boutons sont assez grands pour être touchés du doigt.

Testez sur un **vrai téléphone**, pas seulement dans l'aperçu d'Elementor.

## 7. Les finitions

- **Relisez tous les textes** : une faute d'orthographe dans un portfolio de communicant se remarque immédiatement.
- **Cliquez sur tous les liens et tous les boutons** : aucun ne doit mener à `#` ou à une page vide.
- Ajoutez une **icône de site** (*favicon*), celle qui s'affiche dans l'onglet du navigateur : **Apparence > Personnaliser > Identité du site > Icône du site**.
- Supprimez les pages, les images et les extensions **inutilisées**.
- Parcourez la partie 1 de la [Checklist de mise en ligne](/cours/boite-a-outils/checklist-mise-en-ligne/).

## À retenir

:::note[L'essentiel]
- Chaque projet a sa page, avec **le contexte, votre rôle, la démarche et les résultats**.
- La page **À propos** complète l'accueil : parcours, compétences, CV à télécharger.
- Le **formulaire de contact** envoie ses e-mails par WP Mail SMTP, et il est testé.
- Chaque page a ses **images optimisées**, son **titre SEO**, sa **méta description** et un seul **H1**.
- Le site est vérifié **sur un vrai téléphone**.
:::

:::caution[Les pièges]
- Des projets présentés par des images seules, sans explication.
- Un CV daté, ou nommé `CV final v3.pdf`.
- Un formulaire jamais testé, ou dont la notification arrive dans une boîte que vous ne consultez pas.
- Des mentions légales copiées d'un autre site, avec le nom d'un autre éditeur.
- Des images de plusieurs mégaoctets, qui ralentissent tout le site.
- Un site parfait sur ordinateur, inutilisable sur téléphone.
:::

## Objectifs à la fin de la séance 7

- [ ] Mes pages projets sont construites, à partir d'un modèle commun.
- [ ] La page Projets présente tous mes projets, avec un lien vers chacun.
- [ ] La page À propos est en place, avec mon CV à télécharger.
- [ ] Le formulaire de contact fonctionne, et la notification m'arrive bien.

## Objectifs à la fin de la séance 8

- [ ] La page Mentions légales est rédigée, et accessible depuis le pied de page.
- [ ] Les images sont optimisées, nommées et décrites.
- [ ] Chaque page a son titre SEO, sa méta description et un seul H1.
- [ ] Toutes les pages sont vérifiées sur mobile et sur tablette.
- [ ] Les textes sont relus, et tous les liens fonctionnent.

:::note[Livrable]
- Le **portfolio complet** : toutes les pages intégrées, adaptées au mobile, à l'adresse déjà déposée dans le tableur de suivi.
- **Échéance** : **avant la séance 9**, consacrée aux vérifications finales et au rendu.
:::
