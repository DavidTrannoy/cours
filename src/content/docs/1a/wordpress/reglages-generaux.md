---
title: Réglages généraux
sidebar:
  order: 2
---

Avant de vous lancer dans le contenu, quelques réglages doivent être vérifiés et ajustés dans l'administration WordPress. On les trouve dans le menu **Réglages**, généralement en bas du menu latéral.

## Réglages > Général

C'est ici que se configurent les informations de base de votre site :

- **Titre du site** : le nom affiché dans l'onglet du navigateur et dans les moteurs de recherche
- **Slogan** (tagline) : une courte phrase qui résume votre site, utilisée par défaut par certains thèmes et par les moteurs de recherche
- **Adresse mail d'administration** : l'adresse qui reçoit les notifications techniques du site (commentaires, mises à jour...)
- **Fuseau horaire, format de date et d'heure** : à adapter à votre zone géographique, sinon vos articles peuvent afficher une heure de publication incohérente
- **La semaine commence le** : purement pratique pour l'affichage des calendriers dans l'administration

:::caution[URL du site et URL WordPress]
Deux champs distincts existent (Adresse web de WordPress / Adresse web du site). Ne les modifiez **jamais** sans savoir précisément ce que vous faites : une erreur ici peut rendre votre site inaccessible.
:::

## Réglages > Lecture

Cet onglet définit ce qui s'affiche sur votre page d'accueil (vos derniers articles, ou une page statique de votre choix), et surtout un réglage à ne pas manquer :

:::danger[Visibilité pour les moteurs de recherche]
La case **"Décourager les moteurs de recherche d'indexer ce site"** doit être cochée tant que votre site est en cours de construction ou à usage pédagogique (voir la page [Réalisation](/cours/1a/sae/realisation/) pour la SAÉ). Une fois le site terminé et destiné à être trouvé publiquement, décochez-la.
:::

## Réglages > Permaliens

Les permaliens définissent la structure des adresses (URL) de vos articles et pages. Par défaut, WordPress peut générer des adresses peu lisibles (`?p=123`). Préférez toujours une structure du type **"Titre de la publication"**, qui génère des URL propres et lisibles (`monsite.fr/mon-article`) — un point important pour le SEO (voir la page [Rédaction](/cours/1a/sae/redaction/)).

## Réglages > Discussion

Cet onglet gère les commentaires : qui peut en laisser, s'ils doivent être validés avant publication, les notifications par email associées. Sur un site professionnel, il est courant de désactiver purement et simplement les commentaires si l'usage n'est pas nécessaire.

:::tip[Réflexe anti-spam]
Si vous conservez les commentaires activés, cochez l'option de **modération obligatoire avant publication** : sans elle, votre site peut rapidement être envahi de commentaires publicitaires automatisés (spam).
:::

## À retenir

:::note[L'essentiel]
- **Général** : titre, slogan, adresse mail d'administration, fuseau horaire. Ne touchez jamais aux deux adresses du site.
- **Lecture** : la page d'accueil, et la case qui décourage les moteurs de recherche, cochée tant que le site est en construction.
- **Permaliens** : toujours la structure **Titre de la publication**.
- **Discussion** : commentaires désactivés, ou modérés avant publication.
- Reprenez ces réglages à **chaque nouvelle installation**, et réactivez l'indexation quand le site devient définitif.
:::
