---
title: Création d'articles
sidebar:
  order: 6
---

Après avoir vu ce qu'est un article dans la page [Les articles](/cours/1a/wordpress/articles/), voici comment les créer, les organiser et les afficher concrètement dans WordPress.

## 1. Les catégories

Les catégories structurent vos articles par grands thèmes, et peuvent être hiérarchisées (une catégorie parente, comme "Actualités", peut avoir des sous-catégories comme "Événements").

![Liste des catégories, avec hiérarchie parent/enfant](../../../../assets/s1/creation-articles/articles-002.png)

<sup><sup>Liste des catégories, via Admin > Articles > Catégories</sup></sup>

![Formulaire d'ajout d'une nouvelle catégorie](../../../../assets/s1/creation-articles/articles-003.png)

<sup><sup>Formulaire d'ajout d'une catégorie</sup></sup>

:::tip[Pensez votre arborescence de catégories à l'avance]
Une structure de catégories cohérente, pensée dès le départ, évite d'avoir à tout réorganiser plus tard. Exemple pour un site d'école : des catégories qui reflètent les options, les types de contenus (JPO, diplômés, stages...).
:::

Il est préférable d'associer un article à au moins une catégorie. Sinon, celui-ci se retrouvera dans la catégorie par défaut : « Non classé », ce qui n'est pas optimal.

## 2. Compléter avec des étiquettes

Contrairement aux catégories (peu nombreuses, structurantes), les étiquettes (tags) sont plus nombreuses et transversales : elles sont l'équivalent des *#hashtags* sur les réseaux sociaux.

C'est une autre manière de regrouper les articles selon une ou plusieurs caractéristiques : 

- Tri et recherche facilités pour les internautes
- Impact positif en SEO
- Pas de hiérarchie
- Un article peut ne pas avoir de tag ou une multitude

![Formulaire d'ajout d'une étiquette](../../../../assets/s1/creation-articles/articles-004.png)

Un formulaire dédié vous permet de créer des étiquettes, mais vous pouvez aussi le faire directement lorsque vous rédigez un article.

## 3. Rédiger et publier un article

L'édition d'un article est similaire à la création de page, le contenu s'édite exactement de la même façon. La différence n'est réellement que structurelle, telle qu'expliquée précédemment.
On y accède directement en cliquant sur "+ Créer", ou via le menu principal de gauche "Articles > Nouveau"

On retrouve toutefois quelques différences dans le panneau latéral **Article** (à droite) qui regroupe tous les réglages liés à la publication : catégories, étiquettes, image mise en avant, extrait, commentaires.

![Panneau latéral Article](../../../../assets/s1/creation-articles/articles-006.png)

S'il n'est pas affiché par défaut, le panneau latéral s'ouvre via le bouton suivant  ![Bouton](../../../../assets/s1/creation-articles/articles-010.png)

Il est fortement conseillé d'ajouter une "Image mise en avant" pour chaque article.
En effet, celle-ci peut être récupérée automatiquement lors de la création d'une boucle de requête (voir plus loin).

![Bouton pour définir l'image mise en avant](../../../../assets/s1/creation-articles/articles-007.png)

Le **Récapitulatif** contrôle : la visibilité, la date de publication, l'auteur et l'URL de l'article.
Pour modifier un paramètre, vous devez cliquer sur les liens bleus.

![Récapitulatif de publication](../../../../assets/s1/creation-articles/articles-008.png)

Cochez les catégories concernées, et ajoutez vos étiquettes (avec autocomplétion).

![Sélection des catégories et ajout d'étiquettes](../../../../assets/s1/creation-articles/articles-009.png)

## 4. Comprendre l'architecture globale du site

Pages, catégories, articles et étiquettes s'articulent ensemble pour former la structure de votre site. Exemple d'arborescence illustrant la structure d'un site :

![Schéma d'architecture : pages, catégories, articles, étiquettes](../../../../assets/s1/creation-articles/articles-013.png)

## 5. Afficher une liste d'articles sur une page

Il est fréquent de vouloir : 

- Afficher les actualités en page d’accueil.
- Afficher des sous pages dans un sous menu dans une colonne.
- Afficher les articles liés à une étiquette spécifique dans un autre article
- ...

Pour cela, vous devez utiliser le bloc **Boucle de requête** (Query Loop).

![Variantes de présentation de la boucle de requête](../../../../assets/s1/creation-articles/articles-014.png)

 Ce bloc se compose : 
 
 - d’un « Modèle de publication » qui sera réutilisé pour chaque élément
 - d’une pagination (si besoin)
 - d’une zone configurable s’il n’y a pas de résultats

À l'intérieur, un **Modèle de publication** définit ce qui s'affiche pour chaque article (image, date, titre...), reproduit automatiquement pour chaque article de la liste.

Par défaut, le modèle de publication positionne les éléments les uns sous les autres : 
![Modèle de publication](../../../../assets/s1/creation-articles/articles-015.png)

Il est recommandé de choisir le modèle de droite avec Image, date et titre. En effet, les images illustrant un article vont attirer le regard et favoriser les clics, et donc la lecture de vos contenus.
Rares sont les sites sans images qui produisent des visites récurrentes.

Aidez-vous de la vue d’ensemble pour faire vos modifications.

En ciblant le « Modèle de publication », vous pouvez passer la vue en grille (icône sur fond noir ci-dessous).

![Structure du modèle de publication et rendu d'un article](../../../../assets/s1/creation-articles/articles-016.png)

Et choisir le nombre de colonnes de la grille, via les « Réglages » du bloc (panneau latéral de droite)

Le résultat final combine souvent une mise en colonnes avec la boucle de requête, pour obtenir une grille d'articles :

![Vue en liste et rendu final d'une grille d'articles](../../../../assets/s1/creation-articles/articles-017.png)

:::tip[Rendre le titre cliquable]
Sur le bloc "Titre de publication", pensez à activer **Créer un lien sur le titre** dans le panneau Bloc, pour que chaque titre renvoie vers l'article complet.
:::

![Réglages du bloc Titre de publication : lien et nouvel onglet](../../../../assets/s1/creation-articles/articles-018.png)

D'autres blocs dynamiques sont disponibles pour enrichir vos gabarits (auteur, date de modification, article précédent/suivant, commentaires...) :

![Liste complète des blocs dynamiques disponibles](../../../../assets/s1/creation-articles/articles-019.png)

## 6. Réutiliser une mise en page : les compositions

Une fois une mise en page satisfaisante créée (par exemple votre grille d'articles), vous pouvez la sauvegarder comme **composition réutilisable** via le menu contextuel (clic droit ou menu ⋮ sur le groupe de blocs sélectionné).

![Menu contextuel avec l'option "Créer une composition"](../../../../assets/s1/creation-articles/compositions-002.png)

Vos compositions personnelles, comme celles proposées par défaut, sont ensuite accessibles depuis l'onglet **Compositions** du sélecteur de blocs.

![Bibliothèque de compositions](../../../../assets/s1/creation-articles/compositions-003.png)

:::note[Et Elementor dans tout ça ?]
Vous avez peut-être remarqué le bouton **Modifier avec Elementor** dans l'administration : les deux éditeurs peuvent coexister sur un même site. Nous approfondirons Elementor dans la partie [Structure & Elementor](/cours/1a/elementor/).
:::

## 7. Mise en pratique

- Créez 2 catégories d’articles :
	- Catégories possibles : Actualités, événements, conseils, lifestyle, art, culture, autres…
- Créez entre 4 et 7 étiquettes liées à votre contenu
	- Sport : sport, foot, basket….
	- Beauté : maquillage, soin, bio, healthy….
	- Culture : musique, son, loisirs…

- Créez au moins 2 articles pour chacune de vos catégories :
	- Inventez :
		- une soirée de lancement
		- un test, un comparatif
		- développez une partie de votre contenu (avantages concurrentiels…)
	- Modifiez les dates des articles
	- Ajoutez des étiquettes spécifiques à chaque article.

- Générez des contenus pertinents et cohérents avec votre sujet. Aidez-vous d’une IA, utilisez de jolis prompts complets que vous collerez dans une zone dédiée sur votre article.

- Travaillez une mise en page (composition – non synchronisée) que vous reprendrez pour l’ensemble des articles (a minima : image à la une, titre, 2§, et une image additionnelle, le prompt).
- Variez tout de même les compositions, avec au moins une galerie d’images dans un article.

- Créez une nouvelle page avec :
	- Un titre
	- Un paragraphe de présentation générale
	- Un second titre
	- Une boucle de requête qui va récupérer les articles avec leur titre, leur image mise en avant, leur date, et leurs étiquettes, avec la possibilité d’accéder à l’article en cliquant sur le titre ou l’image.
- Cette page sera définie en tant que page d’accueil.

:::tip[N'oubliez pas de me partager votre travail]
cf. le lien vers le tableur dans [ressources](/cours/1a/ressources/)
:::
