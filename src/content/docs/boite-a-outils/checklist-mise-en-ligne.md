---
title: Checklist de mise en ligne
description: "Les vérifications à faire avant de publier un site : les indispensables, puis les bonnes pratiques d'un projet professionnel."
sidebar:
  label: Checklist de mise en ligne
  order: 5
---

Avant d'annoncer qu'un site est terminé, on le vérifie point par point. Un lien mort, une faute ou un formulaire qui ne part pas suffisent à donner une impression de travail bâclé, même si le reste est réussi.

:::note[Comment utiliser cette liste]
Cette liste n'est **pas une grille de notation**. Pour vos rendus, les attendus sont ceux indiqués dans les consignes de chaque projet.

- La **partie 1** rassemble les indispensables : la plupart figurent déjà dans vos consignes.
- La **partie 2** rassemble les bonnes pratiques d'un **projet professionnel**, quand on livre un site à un client ou qu'on en est responsable. Elles ne sont pas attendues aujourd'hui, mais ce sont de bons réflexes à prendre dès maintenant.
:::

## 1. Les indispensables

### Contenu

- [ ] Toutes les pages prévues sont publiées et accessibles depuis le menu.
- [ ] Aucun texte de remplissage (« Lorem ipsum ») ni lien `#` ne subsiste.
- [ ] Les textes ont été relus : orthographe, majuscules, ponctuation.
- [ ] Les images sont nettes, compressées et ont un texte alternatif (voir [Images pour le web](/cours/boite-a-outils/contenus/images-web/)).

### Navigation

- [ ] Tous les liens fonctionnent : menu, boutons, liens dans le texte, pied de page.
- [ ] Le logo ramène à la page d'accueil.
- [ ] Les liens vers d'autres sites s'ouvrent correctement.

### Affichage

- [ ] La page s'affiche bien sur ordinateur, tablette et téléphone, testée sur un **vrai téléphone** (voir [Le responsive](/cours/boite-a-outils/mise-en-page/responsive/#6-tester)).
- [ ] Le menu mobile s'ouvre, se ferme et mène aux bonnes pages.
- [ ] La charte (couleurs, polices) est respectée sur toutes les pages.

### Formulaire et aspects légaux

- [ ] Le formulaire de contact a été testé avec un **envoi réel**, et le message est bien arrivé.
- [ ] La mention sur les données personnelles est sous le formulaire.
- [ ] La page **mentions légales** existe et est liée depuis le pied de page (voir [Mentions légales & RGPD](/cours/boite-a-outils/contenus/mentions-legales-rgpd/)).

### Référencement

- [ ] Chaque page a un titre SEO, une méta description et **un seul H1** (voir [SEO de base](/cours/boite-a-outils/contenus/seo-de-base/)).
- [ ] La case d'indexation (**Réglages > Lecture**) est réglée selon le site : **cochée** pour un site d'exercice ou de SAÉ, **décochée** pour un site réel comme votre portfolio.

## 2. Pour un projet professionnel

### Adresse et sécurité

- [ ] Le site s'affiche en **HTTPS** (le cadenas dans la barre d'adresse). Chez Infomaniak, le certificat est gratuit et s'active depuis le tableau de bord de l'hébergement.
- [ ] L'identifiant administrateur n'est pas `admin`, et le mot de passe est long et unique.
- [ ] Les extensions et les thèmes inutilisés sont **supprimés**, pas seulement désactivés.
- [ ] WordPress, le thème et les extensions sont **à jour**.

### Finitions

- [ ] Le site a une **icône** (*favicon*), celle qui s'affiche dans l'onglet du navigateur : **Apparence > Personnaliser > Identité du site > Icône du site**.
- [ ] La **page 404** (page introuvable) propose un lien vers l'accueil, au lieu d'une page vide.
- [ ] Le titre et le slogan du site sont renseignés (**Réglages > Général**).

### Performance et accessibilité

- [ ] La page d'accueil a été testée avec [PageSpeed Insights](https://pagespeed.web.dev/), et les principaux problèmes (souvent des images trop lourdes) sont corrigés.
- [ ] Les contrastes entre le texte et le fond sont suffisants (voir le [vérificateur de contraste WebAIM](https://webaim.org/resources/contrastchecker/)).
- [ ] On peut parcourir la page au clavier, avec la touche Tab : les liens et les boutons sont visibles quand ils sont sélectionnés.

### Fiabilité

- [ ] Les **sauvegardes** sont en place, et vous savez comment restaurer le site. Infomaniak sauvegarde l'hébergement automatiquement ; une extension comme **UpdraftPlus** permet d'en garder une copie ailleurs.
- [ ] Les e-mails du formulaire partent par une extension d'envoi (**WP Mail SMTP**), pour ne pas finir en courrier indésirable.
- [ ] Le site est déclaré dans **Google Search Console**, avec son plan du site.

### Livrer à un client

- [ ] Le client a ses propres accès administrateur.
- [ ] Une courte notice explique comment modifier les contenus courants (un texte, une image, une actualité).
- [ ] Le client sait qui renouvelle le **nom de domaine** et l'**hébergement**, et à quelle date.

## Après la mise en ligne

Un site n'est jamais complètement terminé. Prévoyez, au moins une fois par mois :

- les **mises à jour** de WordPress, du thème et des extensions, après une sauvegarde ;
- une vérification rapide : le site s'affiche, le formulaire fonctionne ;
- la mise à jour des contenus : nouveaux projets, informations périmées.

## À retenir

:::note[L'essentiel]
- On vérifie le site **point par point** avant de le livrer : contenu, liens, affichage, formulaire, aspects légaux, référencement.
- Le formulaire se teste avec un **envoi réel**, l'affichage sur un **vrai téléphone**.
- La case d'indexation dépend du site : cochée pour un exercice, décochée pour un site réel.
- Un projet professionnel demande en plus : HTTPS, sécurité, sauvegardes, mises à jour et une livraison claire au client.
:::

:::caution[Les pièges]
- Vérifier seulement la page d'accueil, et oublier les autres pages.
- Tester le formulaire dans l'éditeur, sans envoi réel.
- Laisser des liens `#` dans le menu.
- Livrer un site sans savoir qui le mettra à jour ni qui renouvellera le nom de domaine.
:::
