---
title: Variables & classes
description: "Définir sa charte une seule fois dans Elementor V4 : les variables pour les couleurs et les polices, les classes pour les styles réutilisables."
prerequis:
- "[Construire une page en lignes](/cours/boite-a-outils/mise-en-page/construire-une-page/) : section + conteneur"
sidebar:
  label: Variables & classes
  order: 2
---

Une charte graphique, c'est quelques couleurs et deux polices, utilisées partout sur le site. Avec l'éditeur V4 d'Elementor, on les **définit une seule fois**, puis on les **réutilise**. Si la charte change, on modifie une valeur, et tout le site suit.

Cette fiche donne l'essentiel pour une charte simple : quelques variables, quelques classes, et l'état de survol.

## 1. Trois niveaux

![Variables, classes et éléments : trois niveaux de réutilisation](../../../../assets/s1/elementor-v4/05-variables-classes-elements.svg)

| Niveau | Ce qu'il contient | Exemple |
|---|---|---|
| **Variable** | **Une valeur** nommée : une couleur, une police | `couleur-principale` = `#C5254A` |
| **Classe** | **Un style** : plusieurs réglages réunis | `titre-section` = police des titres + 40 px + `couleur-principale` |
| **Élément** | Un titre, un bouton, un conteneur… qui **porte** une ou plusieurs classes | le titre « Un volcan devenu monument » |

Les variables alimentent les classes, et les classes s'appliquent aux éléments.

## 2. Les variables : votre charte

Créez vos variables **en premier**, avant de construire la page. Un jeu de départ suffit :

| Variable | Rôle |
|---|---|
| `couleur-principale` | La couleur de votre identité |
| `couleur-secondaire` | Les fonds et les éléments secondaires |
| `couleur-accent` | Les boutons et les liens importants |
| `couleur-texte` | Le texte courant |
| `police-titres` | La police des titres |
| `police-texte` | La police du texte courant |

**Créer une variable :**

1. Sélectionnez un élément, onglet **Style**, puis ouvrez un champ de couleur ou de police (par exemple **Typographie** > police).
2. Cliquez sur l'**icône de variable** à côté du champ.
3. Cliquez sur **Create a variable** (ou sur **+** s'il en existe déjà).
4. Saisissez un **nom** et une **valeur**, puis **Save**.

**Utiliser une variable** : cliquez sur l'icône de variable d'un champ, et choisissez-la dans la liste.

**Modifier une variable** : icône **Design System** de la barre du haut, puis la liste des variables.

Votre police n'est pas dans la liste d'Elementor ? Voir [Utiliser ses propres polices](/cours/boite-a-outils/mise-en-page/polices-personnalisees/).

:::note[Ce que les variables acceptent]
Dans la version gratuite, les variables gèrent les **couleurs** et les **polices**. Les variables de **taille** sont réservées à la version Pro.
:::

## 3. Les classes : vos styles réutilisables

Chaque élément possède déjà une classe **local** : elle ne concerne que lui. Une classe **globale**, elle, se crée une fois et s'applique à autant d'éléments que vous voulez.

| | Classe **local** | Classe **globale** |
|---|---|---|
| **S'applique à** | Cet élément seul | Tous les éléments qui la portent |
| **Usage** | Les réglages propres à un élément | Les styles qui se répètent |

**Créer une classe globale :**

1. Sélectionnez l'élément, onglet **Style**.
2. Dans le champ **Classes**, tapez le nom de la classe, puis cliquez sur **Create "nom"**.
3. La classe apparait en **vert** : elle est en cours de modification. Réglez le style dans les sections de l'onglet, en utilisant vos **variables** pour les couleurs et les polices.

**Appliquer la classe à un autre élément** : sélectionnez-le, cliquez dans le champ **Classes** et choisissez la classe dans la liste.

**Revenir aux réglages propres à l'élément** : cliquez sur **local** dans le champ **Classes**.

### Les classes d'un premier site

Quelques classes couvrent la plupart des besoins :

| Classe | Réglages |
|---|---|
| `conteneur` | **Largeur maxi** : 1500 px (voir [Construire une page en lignes](/cours/boite-a-outils/mise-en-page/construire-une-page/)) |
| `titre-section` | `police-titres`, taille, `couleur-principale` |
| `texte` | `police-texte`, taille (16 px minimum), interligne, `couleur-texte` |
| `bouton-principal` | fond `couleur-accent`, couleur du texte, marges internes, arrondi |

:::tip[Une classe ne contient que ce qui est commun]
Dans `conteneur`, on ne met que la largeur maximale, car c'est le seul réglage partagé par tous les conteneurs du site. La direction ou l'alignement, qui changent d'une ligne à l'autre, restent dans **local**.
:::

## 4. Le survol (état Hover)

Une classe peut changer d'apparence quand la souris la survole :

1. Dans le champ **Classes**, cliquez sur les trois points (**…**) à côté de la classe.
2. Choisissez l'état **Hover**.
3. Modifiez seulement ce qui change, par exemple la couleur de fond du bouton.

Pour un changement en douceur, réglez une **Transition** dans la section **Effets**.

## 5. Et les widgets classiques ?

Les widgets des extensions (UAE, Essential Addons…) sont des widgets **classiques** : ils n'ont pas de champ **Classes**, et n'utilisent pas les variables V4. Ils utilisent les **couleurs globales** et la **typographie globale** d'Elementor (menu Elementor > **Réglages du site**), que l'on choisit avec l'icône en forme de globe à côté de chaque champ.

Si vous utilisez des widgets classiques, recréez-y vos couleurs et vos polices avec **les mêmes valeurs** que vos variables. Ces deux réglages ne sont pas reliés : un changement de charte se fait aux deux endroits.

## 6. Enregistrer sans rien perdre

- Une **variable** est enregistrée dès que vous cliquez sur **Save**.
- Une **classe globale** n'est enregistrée qu'au moment où vous **publiez** la page (ou cliquez sur **Mettre à jour**). **Enregistrer le brouillon** (Ctrl+S) ne suffit pas : si vous quittez l'éditeur avant de publier, la classe est perdue.

## À retenir

:::note[L'essentiel]
- Une **variable** est une valeur nommée (couleur, police) ; une **classe** est un style réutilisable ; un **élément** porte des classes.
- On crée d'abord les **variables de la charte**, puis les **classes** qui les utilisent, puis on construit la page.
- Une classe ne contient que les réglages **communs** à tous les éléments qui la portent ; le reste va dans **local**.
- Une classe globale n'est conservée qu'après **publication** de la page.
:::

:::caution[Les pièges]
- Nommer une classe `container` : ce nom est réservé par Elementor. Utilisez `conteneur`.
- Nommer une classe d'après son apparence (`gros-rouge`) : nommez-la d'après son rôle (`titre-section`), le nom restera vrai si la charte change.
- Régler un style dans **local** en croyant modifier la classe : vérifiez que la classe est bien en **vert** avant de régler.
- Saisir un code couleur à la main au lieu de choisir la variable : le jour où la charte change, cet élément ne suivra pas.
:::
