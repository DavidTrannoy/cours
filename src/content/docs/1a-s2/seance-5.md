---
title: "Séance 5 · Créer le site"
description: "Installer WordPress, créer les pages, poser la charte en variables et classes, puis construire l'en-tête et le pied de page."
objectifs:
- Installer un site WordPress propre, et y travailler à deux
- Créer les pages et le menu prévus dans le dossier
- Traduire la charte en variables et en classes
- Construire l'en-tête et le pied de page
duree: 1 h 30
prerequis:
- "Votre dossier d'analyse, déposé ([Séances 3 et 4](/cours/1a-s2/seance-3/))"
- "[Installation de WordPress](/cours/boite-a-outils/hebergement-infomaniak/installation-wordpress/)"
- "[Variables & classes](/cours/boite-a-outils/mise-en-page/variables-classes/)"
- "[En-tête, pied de page & menus](/cours/boite-a-outils/mise-en-page/en-tete-pied-menus/)"
livrable: "L'adresse du site, dans le tableur de suivi"
sidebar:
  label: "Séance 5 · Créer le site"
  order: 5
---

Votre dossier est rendu : la **réalisation** commence. Aujourd'hui, vous préparez tout ce qui est commun aux pages du site. La page d'accueil viendra à la séance suivante.

## 1. Travailler à deux sur WordPress

Le binôme construit **un seul site**, installé sur l'hébergement de l'un des deux. Dans cette page, la **personne A** est celle qui héberge le site, et la **personne B** est son binôme.

### Comment ça se passe

Un site WordPress n'est pas un fichier que l'on s'envoie. Il est installé sur un **serveur**, et on le modifie en ligne, depuis un navigateur. B n'a donc rien à installer : il travaille **directement sur le site de A**.

| | Personne A | Personne B |
|---|---|---|
| **Installe le site** | Oui, sur son hébergement | Non |
| **Se connecte à** | `refonte.prenom-nom.fr/wp-admin` | La **même adresse** |
| **Avec** | Son compte | **Son propre compte** |
| **Travaille depuis** | Son ordinateur | Son ordinateur |

L'adresse du site suivie de `/wp-admin` ouvre l'**administration** : c'est la porte d'entrée commune. Chacun y saisit son identifiant et son mot de passe, puis retrouve le même tableau de bord, les mêmes pages et les mêmes images. Ce que l'un publie est aussitôt en ligne, et l'autre le voit en rechargeant sa page.

### Deux comptes, c'est obligatoire

Chacun travaille avec **son propre compte**. Ne vous prêtez pas celui de A :

- **Vous protégez votre travail** : WordPress reconnaît chaque personne par son compte. Si l'autre est déjà sur une page, il vous prévient. Avec un compte commun, il croit qu'il n'y a qu'une personne, et ne dit rien.
- **On sait qui a fait quoi** : WordPress garde l'auteur de chaque version d'une page. C'est utile pour retrouver une erreur, et pour l'évaluation.
- **Chacun garde son mot de passe** : A n'a pas à donner le sien, et surtout pas celui de son hébergement **Infomaniak**. B n'en a jamais besoin.

### Créer le deuxième compte

Dès que le site est installé ([partie 2](#2-installer-le-site)), A se connecte à l'administration et crée le compte de B :

1. Dans le menu de gauche, ouvrez **Comptes > Ajouter**.
2. **Identifiant** : par exemple `prenom-nom`. Il ne pourra plus être modifié.
3. **Adresse mail** : celle de B. Deux comptes ne peuvent pas avoir la même adresse.
4. **Mot de passe** : B choisit le sien et le saisit lui-même sur l'ordinateur de A. N'attendez pas le mail d'invitation : il n'arrive pas toujours.
5. **Rôle** : choisissez **Administrateur**. Les autres rôles ne donnent pas accès à tous les réglages du site.
6. Validez : B apparaît dans la liste des comptes.

B vérifie tout de suite que son accès fonctionne : **sur son ordinateur**, il ouvre l'adresse du site suivie de `/wp-admin`, et se connecte. Son nom doit s'afficher en haut à droite.

### Ce que l'on peut faire en même temps

Le principe : **deux personnes, deux pages différentes**.

| En même temps ? | Exemples |
|---|---|
| ✅ **Oui** | A modifie l'accueil, B une page interne |
| ✅ **Oui** | A construit l'en-tête, B le pied de page : ce sont deux modèles distincts |
| ✅ **Oui** | A travaille dans Elementor, B importe les images dans la **Médiathèque** ou prépare le menu |
| ❌ **Non** | A et B modifient la même page, même si ce sont deux lignes différentes |
| ❌ **Non** | A et B modifient les variables ou les classes |

Sur une même page, la dernière personne qui enregistre **écrase** le travail de l'autre. Les variables et les classes, elles, sont communes à tout le site : désignez **une seule personne responsable de la charte**. L'autre les utilise, mais lui demande les modifications.

### Si la page est déjà occupée

WordPress ou Elementor affiche un message indiquant que l'autre est en train de modifier la page, et propose de prendre le contrôle. **N'acceptez pas** : revenez en arrière et demandez-lui où il en est.

Vous pouvez prendre le contrôle dans un seul cas : l'autre a tout enregistré, mais a oublié de fermer l'éditeur.

### Passer la main sur une page

1. La personne qui travaille clique sur **Publier** (ou **Mettre à jour**).
2. Elle **quitte l'éditeur**, puis le dit à l'autre.
3. L'autre **ouvre** la page. Si elle était déjà ouverte, il la **recharge** avant de toucher à quoi que ce soit : sinon, il repart de l'ancienne version et l'enregistre par-dessus la nouvelle.

:::tip[Un travail a été écrasé ?]
Dans Elementor, ouvrez l'**historique**, puis l'onglet **Révisions** : vous pouvez y retrouver une version précédente de la page. Faites-le tout de suite, avant d'enregistrer autre chose.
:::

## 2. Installer le site

A installe le site sur un **nouveau sous-domaine** de son hébergement (par exemple `refonte.prenom-nom.fr`), en suivant la fiche [Installation de WordPress](/cours/boite-a-outils/hebergement-infomaniak/installation-wordpress/).

Dès la première connexion :

1. **Thème** : installez et activez **Hello Elementor**.
2. **Extensions** : installez **Elementor** et **UAE** (*Ultimate Addons for Elementor*), puis supprimez celles qui ne servent pas.
3. **Nettoyage** : supprimez l'article *Bonjour tout le monde !* et la page d'exemple.
4. **Réglages > Général** : dans **Titre du site**, saisissez le nom de votre structure **fictive**.
5. **Réglages > Permaliens** : choisissez **Titre de la publication**.
6. **Réglages > Lecture** : cochez **Demander aux moteurs de recherche de ne pas indexer ce site**. C'est l'une des [règles du jeu](/cours/1a-s2/#les-règles-du-jeu).
7. **Comptes > Ajouter** : créez le **compte de votre binôme**, en suivant [les étapes ci-dessus](#créer-le-deuxième-compte).

## 3. Créer les pages et le menu

Reprenez l'arborescence de votre dossier.

1. **Pages > Ajouter** : créez et publiez l'accueil, vos deux pages internes, la page contact et les mentions légales. Elles restent vides pour l'instant.
2. **Réglages > Lecture** : dans **La page d'accueil affiche**, choisissez **Une page statique**, puis votre page *Accueil*.
3. **Apparence > Menus** : créez le menu principal avec vos quatre pages. Les mentions légales iront dans le pied de page.

## 4. Poser la charte

La charte se règle **avant** de construire, en suivant la fiche [Variables & classes](/cours/boite-a-outils/mise-en-page/variables-classes/).

| À créer | Lesquelles |
|---|---|
| **Variables** | Vos quatre couleurs et vos polices, avec les codes exacts de votre dossier |
| **Classes** | `section` (les marges internes), `conteneur` (1500 px maximum), `titre-section`, `texte`, `bouton-principal` avec son état **Hover** |

Pour créer les classes, ouvrez la page *Accueil* avec Elementor et posez-y quelques éléments d'essai : une section, un conteneur, un titre, un texte et un bouton. **Publiez** la page : sans cela, les classes sont perdues.

## 5. L'en-tête et le pied de page

Construisez-les avec **UAE**, et affichez-les sur **tout le site** (voir [En-tête, pied de page & menus](/cours/boite-a-outils/mise-en-page/en-tete-pied-menus/)).

| Zone | Ce qu'on y trouve |
|---|---|
| **En-tête** | Votre nouveau logo (ou le nom, dans la police des titres), avec un lien vers l'accueil, et le menu principal |
| **Pied de page** | Le nom de la structure, le lien vers les mentions légales, et la mention **« Projet étudiant fictif, BUT Info-Com »** |

## 6. Mise en pratique

| | Personne A | Personne B |
|---|---|---|
| **1** | Installe et règle le site, crée le compte de B | Rassemble la charte, le logo et le wireframe |
| **2** | Crée les variables et les classes, **puis publie** | Crée les pages et le menu |
| **3** | Construit l'en-tête | Construit le pied de page |

Attendez que les variables et les classes soient publiées avant de commencer l'en-tête et le pied de page, et **rechargez** l'éditeur pour les voir apparaître.

## À retenir

:::note[L'essentiel]
- **Un site** par binôme, mais **un compte** par personne.
- La charte se pose **avant** la construction : variables, puis classes.
- L'en-tête et le pied de page se construisent **une fois**, pour tout le site.
:::

:::caution[Les pièges]
- Travailler à deux sur la même page.
- Quitter Elementor sans publier : les classes globales sont perdues.
- Garder le vrai nom ou le vrai logo de la structure d'origine.
:::

## Objectifs à la fin de la séance

- [ ] Le site est installé et non indexé.
- [ ] Chacun se connecte à l'administration avec **son propre compte**.
- [ ] Les cinq pages existent, et le menu mène aux bonnes pages.
- [ ] Les variables et les classes reprennent la charte de notre dossier.
- [ ] L'en-tête et le pied de page s'affichent partout, avec la mention « Projet étudiant fictif ».

:::note[Livrable]
L'**adresse du site**, dans le tableur de suivi, **avant la fin de la séance**.
:::
