---
title: Le navigateur et les outils du web
sidebar:
  order: 3
---

Le navigateur n'est pas qu'une fenêtre pour afficher des pages : c'est aussi votre principal outil de travail pour la suite du cours. Autant bien le connaître.

## Les navigateurs courants

Chrome, Firefox, Safari, Edge... Ce sont tous des navigateurs, mais ils n'interprètent pas toujours le code exactement de la même façon. C'est pourquoi on teste toujours un site sur **plusieurs navigateurs** avant de le considérer terminé.

:::tip[Un réflexe à prendre]
Installez au moins deux navigateurs différents sur votre machine de travail. Vous en aurez besoin pour vérifier que vos sites s'affichent correctement partout.
:::

## Barre d'adresse et barre de recherche

Beaucoup de monde tape ses recherches directement dans la barre d'adresse, et ça fonctionne — mais ce n'est pas la même chose :

- la **barre d'adresse** attend une adresse précise (`univ-fcomte.fr`)
- si vous tapez autre chose, le navigateur transmet automatiquement votre texte à un moteur de recherche (Google, Bing...)

## Le cadenas et le HTTPS

Vous avez sûrement déjà remarqué un petit cadenas à côté de l'adresse d'un site. Il indique que la connexion entre vous et le serveur est chiffrée (**HTTPS**) : personne ne peut intercepter ce qui transite entre les deux. Un site sans HTTPS affiche un avertissement — à éviter absolument, notamment pour tout site avec formulaire ou espace de connexion.

## Les cookies

Un cookie est un petit fichier que le serveur dépose sur votre navigateur pour se souvenir de vous d'une visite à l'autre. Sans cookies, un site "oublierait" tout à chaque page rechargée : votre panier d'achat, le fait que vous soyez connecté, vos préférences d'affichage...

On distingue généralement :

- les **cookies de session** : supprimés automatiquement à la fermeture du navigateur
- les **cookies persistants** : conservés plus longtemps (parfois plusieurs mois), pour mémoriser une connexion ou des préférences
- les **cookies tiers** : déposés par un site autre que celui que vous visitez (souvent à des fins publicitaires/de suivi), aujourd'hui de plus en plus limités par les navigateurs

:::note[Le bandeau de consentement]
C'est la raison pour laquelle presque tous les sites vous demandent d'accepter ou de refuser les cookies à votre première visite (obligation liée au RGPD). Vous recroiserez ce sujet quand vous configurerez vos propres sites WordPress.
:::

C'est aussi pour cette raison que la **navigation privée** ne conserve pas les cookies une fois la fenêtre fermée : le site ne se "souviendra" pas de votre passage.

## Fonctionnalités utiles au quotidien

- **favoris** : pour retrouver rapidement les sites que vous consultez souvent
- **historique** : pour retomber sur une page visitée récemment
- **navigation privée** : pour naviguer sans conserver l'historique ni les cookies de session
- **extensions** : des modules complémentaires (bloqueur de publicité, gestionnaire de mots de passe...)

## Pour les curieux : les outils de développement

Tous les navigateurs intègrent des outils de développement (touche `F12`, ou clic droit → "Inspecter"). Ils permettent de voir le code d'une page, sa mise en forme (CSS), et de tester des modifications en direct, sans les enregistrer.
