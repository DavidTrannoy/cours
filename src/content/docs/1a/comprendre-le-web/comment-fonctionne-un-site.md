---
title: Comment fonctionne un site
sidebar:
  order: 2
---

Avant de toucher à WordPress, il faut comprendre ce qui se passe réellement quand vous tapez une adresse dans votre navigateur et qu'une page s'affiche.

## Client et serveur

Un site web repose sur une relation entre deux machines :

- votre ordinateur/smartphone (le **client**) : il demande une page
- un **serveur** : un ordinateur allumé en permanence, quelque part dans le monde, qui stocke les fichiers du site et répond aux demandes

Concrètement : vous tapez une adresse → votre navigateur envoie une demande au serveur → le serveur renvoie les fichiers (texte, images, mise en forme) → votre navigateur les affiche.

:::tip[Une analogie simple]
C'est le même principe qu'une bibliothèque : vous demandez un livre au comptoir (le client), le bibliothécaire va le chercher en réserve et vous l'apporte (le serveur). Vous ne fouillez pas vous-même dans les étagères : vous formulez une demande, et on vous ramène ce que vous avez demandé.
:::

## Le nom de domaine

Chaque serveur a en réalité une adresse numérique (une **adresse IP**, ex : `203.0.113.42`) — impossible à retenir. Le **nom de domaine** (ex : `univ-fcomte.fr`) sert justement à remplacer ce numéro par quelque chose de lisible. Un système appelé **DNS** fait la traduction entre les deux, en coulisses, à chaque fois que vous tapez une adresse.

:::note[Plusieurs noms de domaine, une seule adresse]
Un même serveur (une seule adresse IP) peut héberger **plusieurs sites différents**, chacun avec son propre nom de domaine. C'est ce qui permet à un hébergeur comme Infomaniak de faire tourner des milliers de sites de clients différents sur un nombre limité de serveurs.
:::

### Les sous-domaines

Un nom de domaine peut aussi être découpé en **sous-domaines**, pour organiser plusieurs espaces sous une même adresse principale. Par exemple, à partir du domaine `univ-fcomte.fr` :

- `mail.univ-fcomte.fr`
- `moodle.univ-fcomte.fr`

Chaque sous-domaine peut pointer vers un site différent (parfois même hébergé sur un serveur différent), tout en restant rattaché au même domaine principal. Nous utiliserons cette logique pour installer plusieurs sites lors de nos différents travaux et exercices.
Votre hébergeur peut, également, vous proposer une adresse temporaire du type `votrenom.monsite.infomaniak.com` avant que vous ne branchiez votre propre nom de domaine.

## L'hébergement

Le serveur qui stocke les fichiers de votre site ne vous appartient pas : vous louez de l'espace dessus. C'est ce qu'on appelle l'**hébergement web**. Un hébergeur (Infomaniak, o2switch, OVH...) met à disposition des serveurs, contre un abonnement.

:::caution[Nom de domaine ≠ hébergement]
Ce sont deux services différents, souvent confondus. Vous pouvez acheter un nom de domaine chez un prestataire et héberger votre site chez un autre. En pratique, la plupart des hébergeurs (dont Infomaniak) proposent les deux ensemble, pour simplifier.
:::

## Le navigateur

Le navigateur (Chrome, Firefox, Safari, Edge...) est le logiciel qui envoie la demande au serveur et affiche le résultat. Il interprète le code renvoyé par le serveur (HTML, CSS, JavaScript) pour construire ce que vous voyez à l'écran.

:::note[À retenir]
Un site web = des fichiers stockés sur un serveur (hébergement), accessibles via un nom de domaine, et affichés par un navigateur qui interprète le code envoyé par le serveur.
:::
