---
title: "L'extension « Styles des blocs UAE »"
description: "Télécharger et installer l'extension qui ajoute le widget « Bloc UAE » à Elementor, et conserve les styles V4 des blocs, de l'en-tête et du pied de page."
prerequis:
- "Elementor et **Ultimate Addons for Elementor** (UAE) installés et activés"
- "[En-tête, pied de page & menus](/cours/boite-a-outils/mise-en-page/en-tete-pied-menus/)"
sidebar:
  label: Extension Styles des blocs UAE
  order: 6
---

Avec **UAE**, on crée un en-tête, un pied de page et des blocs qui s'affichent sur plusieurs pages. Mais UAE et les **éléments V4** d'Elementor (Flexbox, Bloc Div, Titre V4…) ne s'entendent pas toujours : il arrive que le contenu s'affiche **sans sa mise en forme**. Et pour placer un bloc dans une page, UAE ne propose qu'un code à copier.

Cette petite extension, créée pour ce cours, règle les deux problèmes.

## 1. Ce que fait l'extension

| Où ? | Sans l'extension | Avec l'extension |
|---|---|---|
| **Dans l'éditeur**, pour placer un bloc | Il faut copier son code court et le coller dans la page | On le choisit dans une liste, avec le widget **Bloc UAE** |
| **Sur le site**, un bloc placé dans une page | Le texte apparait, sans ses couleurs, ses tailles ni ses espacements | Le bloc garde ses styles |
| **Dans l'éditeur**, quand vous modifiez une page | L'en-tête, le pied de page et les blocs autour de la page perdent leurs styles V4 | Ils s'affichent comme sur le site |

**En avez-vous besoin ?**

- Vous placez un [bloc personnalisé](/cours/boite-a-outils/mise-en-page/reutiliser/#5-un-bloc-à-lendroit-de-votre-choix) dans une page : **oui**, sinon vos visiteurs verront un bloc sans mise en forme.
- Vous avez seulement un en-tête et un pied de page : elle est **facultative**. Vos visiteurs les voient déjà correctement ; l'extension améliore seulement l'aperçu dans l'éditeur.

## 2. Télécharger l'extension

**[Télécharger « Styles des blocs UAE »](/cours/telechargements/styles-blocs-uae.zip)** (version 1.2.0, fichier `.zip`, 6 Ko)

Gardez le fichier tel quel, **sans le décompresser**.

## 3. L'installer à la main

Cette extension ne vient pas du catalogue de WordPress : vous ne la trouverez pas avec la recherche d'extensions. Il faut donc téléverser le fichier.

1. Dans l'administration WordPress, ouvrez **Extensions > Ajouter une extension**.
2. En haut de la page, cliquez sur **Téléverser une extension**.
3. Choisissez le fichier `styles-blocs-uae.zip`, puis cliquez sur **Installer maintenant**.
4. Cliquez sur **Activer l'extension**.

C'est terminé : il n'y a **aucun réglage**, et aucun nouveau menu n'apparait dans l'administration. Le widget **Bloc UAE** est disponible dans Elementor.

:::caution[N'installez pas n'importe quel fichier .zip]
Une extension a accès à **tout votre site**. N'installez à la main que des fichiers dont vous connaissez l'auteur, et jamais une extension payante proposée « gratuitement » sur un site inconnu : c'est un moyen classique de pirater un site.
:::

## 4. Utiliser le widget Bloc UAE

Il vous faut d'abord un bloc de type **Bloc personnalisé** (voir [Créer le bloc](/cours/boite-a-outils/mise-en-page/reutiliser/#créer-le-bloc)).

1. Ouvrez la page avec Elementor, et tapez `bloc` dans la recherche de widgets. **Bloc UAE** se trouve dans les rubriques **Ultimate Addons** et **Général**.
2. Glissez-le à l'endroit voulu.
3. Dans **Bloc à afficher**, choisissez le bloc. La mention *(non publié)* signale un bloc que vos visiteurs ne verront pas encore.
4. Publiez la page.

Deux liens sont placés sous la liste : **Modifier ce bloc** ouvre le bloc choisi dans un nouvel onglet, et **Voir tous les blocs UAE** affiche la liste complète.

Le widget ne règle pas l'aspect du bloc : ses couleurs, ses textes et ses espacements se modifient **dans le bloc**, et changent alors sur toutes les pages.

## 5. Vérifier que tout fonctionne

1. Ouvrez en **navigation privée** une page qui contient un bloc : ses couleurs, ses tailles et ses espacements sont là.
2. Ouvrez cette même page avec **Elementor** : le bloc, l'en-tête et le pied de page ont le même aspect que sur le site.

## 6. La mettre à jour

WordPress ne vous préviendra pas quand une nouvelle version sort. Pour comparer, regardez le numéro affiché dans **Extensions > Extensions installées** et celui indiqué sur cette page.

Pour mettre à jour, téléchargez le nouveau fichier et téléversez-le comme la première fois. WordPress détecte que l'extension est déjà installée : cliquez sur **Remplacer l'extension actuelle par celle que vous avez téléversée**.

Les blocs déjà insérés avec un code court continuent de fonctionner : vous n'avez rien à refaire.

## 7. Un problème d'affichage ?

| Problème | Que vérifier ? |
|---|---|
| Le widget **Bloc UAE** est introuvable | L'extension et UAE sont **activés** dans **Extensions > Extensions installées**, et l'extension est en version 1.2.0 ou plus. Rechargez ensuite l'éditeur |
| Votre bloc n'est pas dans la liste | Son type est bien **Bloc personnalisé**. S'il vient d'être créé, rechargez l'éditeur |
| « Ce bloc est vide, supprimé ou non publié » | Le bloc a un contenu, et il est **publié** |
| « Ce bloc se contient lui-même » | Vous avez placé le widget dans le bloc qu'il doit afficher : supprimez-le |
| Le bloc s'affiche sans mise en forme | Videz le **cache** du site, si vous utilisez une extension de cache, puis rechargez la page |

**Vous ne pouvez pas installer l'extension ?** Insérez le bloc avec son **code court**, et construisez-le avec des éléments **classiques** : le **Conteneur** de la rubrique **Mise en page**, et les widgets de la rubrique **Basique**. Leurs styles se règlent avec les couleurs et la typographie globales (voir [Et les widgets classiques ?](/cours/boite-a-outils/mise-en-page/variables-classes/#5-et-les-widgets-classiques-)).

## À retenir

:::note[L'essentiel]
- Elle ajoute le widget **Bloc UAE** : on choisit le bloc à afficher dans une liste.
- Elle est **indispensable** pour utiliser des éléments V4 dans un bloc placé dans une page.
- Pour l'en-tête et le pied de page, elle améliore seulement l'aperçu **dans l'éditeur**.
- On l'installe avec **Téléverser une extension**, puis on l'active. Rien à régler.
:::

:::caution[Les pièges]
- Décompresser le fichier `.zip` avant de le téléverser : WordPress attend le `.zip`. Sur Mac, Safari le décompresse parfois tout seul.
- Installer l'extension sans l'**activer**.
- Désactiver l'extension une fois le site terminé : les blocs placés avec le widget **disparaitraient** des pages, et ceux insérés avec un code court perdraient leur mise en forme.
:::
