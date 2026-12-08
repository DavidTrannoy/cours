---
title: "Séance 2 · Page monument (1/2)"
description: "Construire la page de présentation d'un monument : la charte en variables et classes, les lignes de la page, les espacements, l'en-tête, le pied de page et le menu."
objectifs:
- Définir une charte simple avec des variables et des classes
- Construire une page ligne par ligne, avec des espacements réguliers
- Créer l'en-tête, le pied de page et le menu de la page
- Préparer les boutons qui mèneront à la billetterie
prerequis:
- "[Construire une page en lignes](/cours/boite-a-outils/mise-en-page/construire-une-page/)"
- "[Variables & classes](/cours/boite-a-outils/mise-en-page/variables-classes/)"
- "[En-tête, pied de page & menus](/cours/boite-a-outils/mise-en-page/en-tete-pied-menus/)"
sidebar:
  label: "Séance 2 · Page monument (1/2)"
  order: 2
---

Pendant les séances 2 et 3, vous réalisez **la page de présentation d'un monument**. C'est un exercice complet, qui vous fait reprendre les bases d'Elementor avant de construire votre portfolio : tout ce que vous mettez en place ici (variables, classes, construction en lignes) vous servira ensuite.

La page est **notée à la fin de la séance 3**. À la séance 4, vous y ajouterez un formulaire de billetterie, noté lui aussi.

## 1. Le sujet

Une **page unique** qui donne envie de visiter un monument, et qui pousse à **réserver**.

- Le monument est **au choix**, partout dans le monde.
- Il doit **se visiter avec une billetterie**, ou à défaut proposer une **expérience réservable** (visite guidée, croisière, accès à un point de vue…) : la page mène à une réservation.

<details>
<summary><strong>Besoin d'idées ? Afficher des suggestions</strong></summary>

| Monument | Lieu |
|---|---|
| L'Alhambra | Grenade, Espagne |
| La Sagrada Família | Barcelone, Espagne |
| Le Colisée | Rome, Italie |
| L'Acropole | Athènes, Grèce |
| Le château de Chambord | Loir-et-Cher, France |
| L'abbaye du Mont-Saint-Michel | Normandie, France |
| La Tour de Londres | Londres, Royaume-Uni |
| Le château de Neuschwanstein | Bavière, Allemagne |
| Le site de Pétra | Jordanie |
| Le Taj Mahal | Agra, Inde |
| Le temple d'Angkor Vat | Cambodge |
| Le château de Himeji | Japon |
| Le Machu Picchu | Pérou |
| La statue de la Liberté | New York, États-Unis |
| L'Opéra de Sydney (visite guidée) | Australie |
| Le Christ Rédempteur (train du Corcovado) | Rio de Janeiro, Brésil |

</details>

:::note[Les contenus peuvent être générés par l'IA]
L'exercice porte sur la **construction** de la page, pas sur sa rédaction : vous pouvez générer les textes avec une IA. Relisez-les quand même, et vérifiez les informations pratiques (horaires, tarifs).

Pour les images, utilisez des photos libres de droits ([Unsplash](https://unsplash.com/), [Pexels](https://www.pexels.com/)) ou celles de l'espace presse du monument, et préparez-les avant de les importer (voir [Images pour le web](/cours/boite-a-outils/contenus/images-web/)).
:::

### Où travailler ?

Sur le **sous-domaine que vous utilisiez en 1re année**. Créez-y une nouvelle page, avec le thème **Hello Elementor** et l'extension **Elementor** à jour.

Le site doit rester **non indexé** : dans **Réglages > Lecture**, la case qui demande aux moteurs de recherche de ne pas indexer le site reste cochée.

### Un exemple de résultat

La page [Le mont Fuji](https://demo.david-trannoy.fr/le-mont-fuji/) montre ce à quoi peut ressembler une page de ce type. C'est un **exemple**, pas un modèle à recopier : votre page doit avoir sa propre charte, sa propre organisation et ses propres choix de widgets.

## 2. Ce que la page doit contenir

Votre page compte **au moins 7 lignes**. L'ordre et la forme sont libres, mais on y trouve :

| Ligne | Contenu |
|---|---|
| **En-tête** | Le nom du monument (ou un logo), le menu |
| **Accroche (hero)** | Une grande image, un titre, une phrase d'accroche, un bouton **Réserver** |
| **Présentation** | Ce qu'est le monument, en quelques paragraphes, avec une image |
| **Histoire** | Les grandes dates, ou les étapes de sa construction |
| **Informations pratiques** | Horaires, accès, tarifs |
| **Appel à l'action** | Une invitation à réserver, avec un bouton |
| **Pied de page** | Liens, crédits, et la mention : *« Site réalisé dans le cadre d'un projet pédagogique. Images et textes non contractuels. »* |

Ajoutez les lignes qui servent votre monument : chiffres clés, galerie, avis de visiteurs, FAQ… La séance 3 vous fera découvrir des widgets pour les enrichir.

## 3. Mise en pratique

### Étape 1 : préparer les contenus

1. Choisissez votre monument, et vérifiez qu'il a une billetterie ou une expérience réservable.
2. Rassemblez les textes de chaque ligne (générés ou rédigés) dans un document.
3. Choisissez 5 à 8 images, puis **redimensionnez-les, compressez-les et renommez-les** avant de les importer.

### Étape 2 : poser la charte (variables et classes)

1. Créez vos **variables** : 3 ou 4 couleurs et 2 polices, choisies pour coller à l'ambiance du monument.
2. Créez vos **classes** : `conteneur` (1500 px maximum), `titre-section`, `texte`, `bouton-principal` avec son état **Hover**.

Tout le style de la page passe ensuite par ces variables et ces classes (voir [Variables & classes](/cours/boite-a-outils/mise-en-page/variables-classes/)).

### Étape 3 : construire la page ligne par ligne

Chaque ligne = une **section** pleine largeur (le fond) + un **conteneur** centré (le contenu). Construisez les lignes de haut en bas, en commençant par l'accroche (voir [Construire une page en lignes](/cours/boite-a-outils/mise-en-page/construire-une-page/)).

**Variez les widgets** : titre, texte, image, bouton, mais aussi icônes, listes, séparateurs, citation, vidéo, carte… Une page faite uniquement de titres et de paragraphes est monotone.

### Étape 4 : soigner les espacements

Les espacements font la différence entre une page amateur et une page professionnelle. Fixez quelques valeurs, et **tenez-vous-y** sur toute la page :

| Espacement | Valeur conseillée (ordinateur) |
|---|---|
| Marge interne haute et basse d'une section | 80 à 120 px |
| Marge interne gauche et droite d'une section | 24 px |
| Espace entre un titre de section et son contenu | 32 à 48 px |
| Espace entre deux colonnes ou deux cartes | 24 à 32 px |

:::tip[Les mêmes valeurs partout]
Deux sections qui n'ont pas la même marge interne se remarquent immédiatement. Mettez la marge interne des sections dans une classe (par exemple `section`), et appliquez-la à toutes les lignes : l'espacement sera identique partout, et vous le modifierez en une fois.
:::

### Étape 5 : l'en-tête, le pied de page et le menu

1. Créez un **menu** dans WordPress (**Apparence > Menus**) avec 4 ou 5 entrées : Le monument, Histoire, Infos pratiques, Billetterie… Ce sont des **faux liens** : utilisez des liens personnalisés avec l'adresse `#`.
2. Construisez l'**en-tête** et le **pied de page** avec UAE, et affichez-y le menu avec le widget **Menu de navigation** (voir [En-tête, pied de page & menus](/cours/boite-a-outils/mise-en-page/en-tete-pied-menus/)).

### Étape 6 : les boutons de billetterie

Placez au moins **deux boutons « Réserver »** : un dans l'accroche, un dans l'appel à l'action. Pour l'instant, ils mènent à `#` : ils pointeront vers le formulaire de billetterie que vous créerez à la séance 4.

## 4. Ce qui sera évalué

La page est notée à la fin de la séance 3, sur trois critères :

| Critère | Ce qui est regardé |
|---|---|
| **Construction en lignes** | Chaque ligne est une section + un conteneur de 1500 px maximum. Les **espacements** sont réguliers. Les **widgets** sont variés. |
| **Variables et classes** | Les couleurs et les polices passent par des variables, les styles répétés par des classes. |
| **En-tête, pied de page et menu** | Ils sont construits avec UAE, le menu fonctionne, la mention pédagogique est présente. |

## Objectifs à la fin de la séance

- [ ] Le monument est choisi, les textes et les images sont prêts.
- [ ] Les variables et les classes de la charte sont créées.
- [ ] Quelques lignes de la page sont construites, avec des espacements réguliers.
- [ ] L'en-tête, le pied de page et le menu sont en place.
- [ ] La page est **publiée** : les classes globales ne sont enregistrées qu'à la publication.
