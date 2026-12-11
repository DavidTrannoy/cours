---
title: "Séance 10 · Finitions : mobile, SEO, mentions légales"
description: "Adapter le site aux téléphones, régler le référencement de chaque page et rédiger les mentions légales."
objectifs:
- Adapter toutes les pages à la tablette et au mobile
- Remplir le titre SEO et la méta description de chaque page
- Rédiger les mentions légales d'un projet étudiant
duree: 1 h 30
prerequis:
- "Les quatre pages construites ([Séance 9](/cours/1a-s2/seance-9/))"
- "[Le responsive](/cours/boite-a-outils/mise-en-page/responsive/)"
- "[SEO de base](/cours/boite-a-outils/contenus/seo-de-base/)"
- "[Mentions légales & RGPD](/cours/boite-a-outils/contenus/mentions-legales-rgpd/)"
livrable: "Le site terminé, avant la séance 11"
sidebar:
  label: "Séance 10 · Finitions"
  order: 10
---

Les quatre pages sont construites. Il reste ce que l'on oublie souvent : l'affichage sur **téléphone**, le **référencement** et les **mentions légales**. C'est la dernière séance de travail avant la présentation.

## 1. Le mobile

La fiche [Le responsive](/cours/boite-a-outils/mise-en-page/responsive/) détaille la méthode. Elementor a trois modes : les réglages de l'ordinateur **descendent** vers la tablette, puis vers le mobile. On n'y change que **ce qui pose problème**.

Travaillez dans cet ordre, chaque étape allège la suivante :

| Ordre | Quoi | Que faire |
|---|---|---|
| **1** | Les **classes** | Réduire la taille des titres, et les marges hautes et basses de `section` |
| **2** | L'**en-tête** et le **pied de page** | Afficher le bouton **☰**, empiler les colonnes |
| **3** | Les **pages**, ligne par ligne | Empiler les colonnes : **Direction** en **colonne** |

Puis vérifiez chaque page sur un **vrai téléphone** :

- [ ] Rien ne déborde : la page ne défile pas de gauche à droite.
- [ ] Les textes se lisent sans zoomer.
- [ ] Les boutons se touchent facilement, et le menu **☰** fonctionne.
- [ ] Le formulaire se remplit sans difficulté.

:::caution[Vérifiez le mode actif]
Regardez toujours la barre du haut avant de toucher à un réglage : en mode Ordinateur, vous modifiez **toutes** les tailles d'écran.
:::

## 2. Le référencement

Votre site **reste non indexé** : il n'apparaîtra pas dans Google. Mais un vrai site aurait besoin de ces réglages, et ils sont évalués.

Installez l'extension **Yoast SEO**, puis, pour chacune des quatre pages, remplissez son encart sous le contenu de la page, dans l'éditeur **WordPress** (pas dans Elementor) :

| Champ | Ce qu'on écrit | Exemple |
|---|---|---|
| **Titre SEO** | Le sujet de la page, puis le nom (60 caractères environ) | *Cours de canoë pour enfants à Besançon – Les Pagaies bleues* |
| **Méta description** | Ce que le visiteur va trouver (155 caractères environ) | *Dès 8 ans, une heure de canoë chaque mercredi au pied de la citadelle. Matériel prêté, encadrement diplômé. Découvrez les tarifs.* |

Vérifiez aussi :

- [ ] **un seul H1** par page ;
- [ ] une **adresse** courte et lisible (`/tarifs/`) ;
- [ ] un **texte alternatif** sur chaque image qui montre quelque chose (voir [Images pour le web](/cours/boite-a-outils/contenus/images-web/#6-le-texte-alternatif)).

## 3. Les mentions légales

La structure est fictive, mais le site, lui, a de **vrais auteurs** : vous. Ces informations-là ne s'inventent pas. Remplissez la page *Mentions légales* à partir de ce modèle :

```text
Mentions légales

Projet étudiant fictif
Ce site est réalisé dans le cadre du BUT Information-Communication de
l'IUT Besançon-Vesoul-Dole. La structure présentée n'existe pas. Aucune
prestation n'est vendue, aucune demande n'est traitée.

Éditeurs du site
[Prénom Nom] et [Prénom Nom], étudiants en BUT Information-Communication
Contact : hello@prenom-nom.fr

Directeur de la publication
[Prénom Nom de la personne qui héberge le site]

Hébergement
[Nom, adresse et téléphone d'Infomaniak, à recopier depuis leur site]

Données personnelles
Les informations saisies dans le formulaire de contact servent uniquement
à tester son fonctionnement. Elles sont supprimées à la fin du projet.
Vous pouvez demander à les consulter, les corriger ou les supprimer à
l'adresse ci-dessus.

Crédits
Photographies : [auteurs ou banques d'images].
```

:::caution[Ne nommez pas la vraie structure]
Le nom et l'adresse du site d'origine restent dans votre dossier. Ils n'apparaissent nulle part sur le site, pas même dans les mentions légales.
:::

## 4. Mise en pratique

| | Personne A (responsable de la charte) | Personne B |
|---|---|---|
| **1** | Adapte les classes, l'en-tête et le pied de page au mobile, **puis publie** | Rédige les mentions légales et installe Yoast SEO |
| **2** | **Accueil** et **contact** : mobile, puis SEO | **Pages internes** : mobile, puis SEO |
| **3** | Teste les pages de B sur son téléphone | Teste les pages de A sur son téléphone |

B attend que A ait publié les classes avant d'adapter ses pages : sinon, il corrigerait à la main ce que la classe va régler.

## À retenir

:::note[L'essentiel]
- Mobile : **les classes d'abord**, puis l'en-tête et le pied de page, puis les pages.
- SEO : **un titre et une description** par page, un seul H1, des images décrites.
- Mentions légales : la structure est fictive, les **auteurs** et l'**hébergeur** sont réels.
:::

:::caution[Les pièges]
- Dérégler la version ordinateur en croyant être en mode mobile.
- Ne tester que l'accueil.
- Décocher la case de non-indexation : elle reste **cochée**.
:::

## Objectifs à la fin de la séance

- [ ] Les quatre pages sont lisibles sur un vrai téléphone.
- [ ] Chaque page a son titre SEO et sa méta description.
- [ ] Les mentions légales sont complètes, avec un lien dans le pied de page.

:::note[Livrable]
Le **site terminé**, **avant la séance 11**. Il ne restera que les dernières vérifications et la présentation.
:::
