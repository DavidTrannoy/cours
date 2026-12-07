---
title: Mise en page avec Elementor V4
description: "Le nouvel éditeur d'Elementor (V4) : conteneurs, onglet Style, classes, états, variables et responsive."
objectifs:
- Comprendre le principe du style par classes
- Utiliser les conteneurs Div Block, Flexbox et Grid
- Créer et appliquer des classes globales et des variables
- Régler les états (survol) et l'affichage responsive
prerequis:
- "[Bases d'Elementor](/cours/1a/elementor/bases-elementor/)"
sidebar:
  order: 2
---

Dans [Bases d'Elementor](/cours/1a/elementor/bases-elementor/), vous avez découvert l'éditeur classique : une page organisée en **conteneurs, colonnes et widgets**, et un panneau à trois onglets (*Contenu, Style, Avancé*). Elementor 4 introduit un nouvel éditeur, dit **éditeur V4** (ou *atomique*), qui change la façon de construire et de styler une page.

Cette page explique comment il fonctionne et comment s'en servir pour composer des mises en page propres, cohérentes et faciles à maintenir.

:::note[Une version, deux éditeurs]
L'éditeur V4 est conçu pour **coexister** avec l'éditeur classique : une même page peut mélanger des éléments V3 et V4, et vos anciennes pages continuent de fonctionner. Sur un site qui tourne sous Elementor 4.x, les éléments V4 sont proposés par défaut.
:::

## 1. Le principe : le style passe par des classes

Dans l'éditeur classique, chaque widget porte ses propres réglages : pour avoir trois titres identiques, on règle trois fois la même police, la même couleur, la même taille.

Avec la V4, on raisonne comme en CSS : on **définit un style une fois** dans une **classe**, puis on **applique cette classe** à tous les éléments concernés. Si le style doit changer, on modifie la classe, et tous les éléments qui l'utilisent suivent.

Ce fonctionnement apporte :

- **moins de répétitions** : un style, plusieurs éléments ;
- **un site cohérent** : les titres, boutons ou cartes se ressemblent parce qu'ils partagent la même classe ;
- **des pages plus légères** : un HTML moins imbriqué (plus de colonnes) et moins de CSS dupliqué.

## 2. Activer l'éditeur V4

Si les éléments V4 n'apparaissent pas dans votre panneau, on les active depuis l'administration WordPress : **Elementor > Editor > Settings**, onglet **Atomic Editor**, puis le bouton **Try out the new experience**. Il faut ensuite ouvrir une page dans Elementor et cliquer sur le même bouton pour que les éléments V4 s'affichent.

Une fois activés, les éléments V4 apparaissent dans le panneau avec une petite icône « atomique », dans la catégorie **V4 Elements**, à côté des widgets classiques.

:::caution[Sauvegardez avant d'activer]
L'activation de fonctions récentes peut modifier d'autres réglages (par exemple les conteneurs Flexbox). Sur un site qui contient déjà du contenu, faites une sauvegarde avant.
:::

:::tip[Intitulés]
Les noms exacts des menus et des boutons dépendent de la version d'Elementor et de la traduction installée. Dans cette page, les intitulés sont donnés en anglais, comme dans la documentation officielle, avec une traduction quand c'est utile.
:::

## 3. Ce qui change par rapport à l'éditeur classique

![Structure d'une page : éditeur classique et éditeur V4](../../../../assets/s1/elementor-v4/01-structure-v3-v4.svg)

| | Éditeur classique (3.x) | Éditeur V4 |
|---|---|---|
| **Structure** | Conteneur > Colonne > Widget | Conteneurs imbriqués (Div Block, Flexbox, Grid) contenant des éléments |
| **Panneau d'un élément** | 3 onglets : Contenu, Style, Avancé (les options varient) | 2 onglets : **General** (propre à l'élément) et **Style** (identique pour tous) |
| **Appliquer un style** | Réglages propres à chaque widget | **Classes** réutilisables, plus une classe *local* par élément |
| **Couleurs et polices partagées** | Couleurs et polices globales du site | **Variables** (et classes) |
| **Responsive** | Options marquées d'une icône d'appareil, uniquement certaines | Un **mode responsive** dans la barre du haut : toutes les options sont réglables par appareil |
| **Dégradés** | 2 couleurs | Nombre de couleurs illimité |
| **Fonds et ombres** | Pas de couches multiples | Plusieurs **couches** de fond et d'ombre |
| **Code HTML libre** | Possible dans certains widgets | Non prévu |
| **Bouton « réinitialiser »** | Présent sur de nombreuses options | Absent |

## 4. Les éléments V4

### Les conteneurs

Un **conteneur** sert à organiser d'autres éléments (y compris d'autres conteneurs). La V4 en propose trois :

| Conteneur | Quand l'utiliser |
|---|---|
| **Div Block** | Regrouper des éléments dans une structure simple. Plus léger, il se charge plus vite. |
| **Flexbox** | Organiser des éléments en ligne ou en colonne, avec un contrôle fin de l'alignement, de l'espacement et du passage à la ligne. |
| **Grid** | Disposer des éléments dans une grille de lignes et de colonnes. |

L'onglet **General** d'un conteneur propose deux réglages :

- **HTML tag** (balise HTML) : *Div, Header, Section, Article, Aside* ou *Footer*. Choisir la balise qui correspond au rôle de la zone (un `Header` pour l'en-tête, un `Footer` pour le pied de page) aide les moteurs de recherche et les lecteurs d'écran à comprendre la page.
- **Link** : rend **tout le conteneur cliquable**. Attention, les éléments qu'il contient ne sont alors plus cliquables séparément.

### Les éléments de contenu

Les éléments V4 les plus courants sont :

| Élément | Usage |
|---|---|
| **Heading** | Un titre, avec le choix de sa balise HTML (niveau de titre). |
| **Paragraph** | Un paragraphe de texte. |
| **Image** | Une image, depuis la médiathèque. |
| **Button** | Un bouton avec son lien. |
| **SVG** | Une image vectorielle, comme une icône ou un logo. |
| **Divider** | Un séparateur horizontal. |
| **Vidéos** | Une vidéo YouTube, hébergée sur le site, ou en arrière-plan. |
| **Tabs** | Un contenu organisé en onglets. |
| **Accordion** | Des sections qui se déplient au clic. |
| **Form** | Un formulaire (fonction réservée à la version Pro). |

:::note[Mélanger V3 et V4]
Quand vous glissez un élément V4 dans une page, l'éditeur le place dans un conteneur classique. Vous pouvez donc adopter la V4 progressivement, au fil de vos pages.
:::

## 5. L'onglet Style

Chaque élément V4 possède deux onglets : **General**, qui contient ses réglages propres (le texte d'un titre, le lien d'un bouton…), et **Style**, qui est **identique pour tous les éléments**, conteneurs comme éléments de contenu.

![Les onglets du panneau, dans l'éditeur classique et dans l'éditeur V4](../../../../assets/s1/elementor-v4/02-onglets-v3-v4.svg)

L'onglet **Style** est organisé en huit sections, qui regroupent ce que l'on réglait auparavant dans les onglets *Style* et *Avancé*.

| Section | Ce qu'on y règle |
|---|---|
| **Layout** (mise en page) | La façon dont un élément dispose son contenu : affichage, direction, alignement, espacement, retour à la ligne. |
| **Spacing** (espacement) | Les marges internes (*padding*) et externes (*margin*). |
| **Size** (taille) | Largeur, hauteur, minimum, maximum, débordement. |
| **Position** | Le placement dans la page : normal, décalé, superposé, fixe ou collant. |
| **Typography** (typographie) | La police, la taille, l'alignement, la couleur du texte. |
| **Background** (arrière-plan) | Une couleur, un dégradé, une image, en plusieurs couches. |
| **Border** (bordure) | Épaisseur, couleur, style, arrondi des coins. |
| **Effects** (effets) | Ombres, transparence, filtres, transformations, transitions. |

### Layout

La section **Layout** commence par la valeur de **Display** :

| Valeur | Effet |
|---|---|
| **Block** | L'élément occupe toute la largeur disponible. |
| **Flex** | Active les options de disposition flexible (voir ci-dessous). C'est le mode des conteneurs. |
| **Inline-block** | L'élément reste dans le flux du texte, tout en gardant sa propre largeur et sa propre hauteur. |
| **None** | L'élément est **masqué** à la taille d'écran choisie. |

:::tip[Masquer sur mobile]
Passez en mode responsive Mobile, puis réglez **Display** sur **None** : l'élément reste visible sur ordinateur et disparait sur mobile.
:::

Avec **Flex**, on dispose de plusieurs options :

| Option | Rôle |
|---|---|
| **Direction** | Place les enfants en ligne (**Row**) ou en colonne (**Column**), dans un sens ou dans l'autre. |
| **Justify content** | Aligne les enfants sur l'axe principal : *Start, Center, End, Space between, Space around, Space evenly*. |
| **Align items** | Aligne les enfants sur l'axe perpendiculaire : *Start, Center, End, Stretch*. |
| **Gaps** | Fixe l'espace entre les enfants. |
| **Wrap** | Que faire quand les enfants ne tiennent pas : *No wrap* (ils sont coupés), *Wrap* (ils passent à la ligne suivante), *Reverse wrap* (même chose, dans l'ordre inverse). |

### Spacing

La section **Spacing** reprend le principe du *box model* vu dans [Bases d'Elementor](/cours/1a/elementor/bases-elementor/) : un réglage pour le **padding** (intérieur), un pour les **marges** (extérieur). Le **cadenas** lie les quatre côtés : une seule valeur s'applique alors partout. Cliquez dessus pour régler chaque côté séparément.

### Size

La section **Size** règle la largeur et la hauteur, avec :

- **Min** et **Max** : la plus petite et la plus grande largeur que l'élément peut prendre ;
- **Overflow** : que faire du contenu qui dépasse. *Visible* le laisse dépasser, *Hidden* le coupe, *Auto* ajoute une barre de défilement.

Le lien **Show more** ouvre deux réglages utiles pour les images :

- **Aspect ratio** : fixe les proportions (par exemple 16/9) ;
- **Object fit** : comment l'image remplit son cadre. *Cover* remplit en rognant, *Contain* montre toute l'image (avec éventuellement des vides), *Fill* étire, *Scale down* réduit au besoin.

### Position

La section **Position** propose cinq modes :

| Mode | Comportement |
|---|---|
| **Static** | Par défaut : l'élément reste à sa place normale. |
| **Relative** | Décale l'élément par rapport à sa place d'origine. |
| **Absolute** | Place l'élément par rapport au parent le plus proche qui est en *Relative* (sinon, par rapport à la page). |
| **Fixed** | L'élément reste au même endroit de l'écran quand on fait défiler la page. |
| **Sticky** | L'élément reste visible pendant le défilement, tant que son parent est à l'écran. |

Les champs **Top, Bottom, Left, Right** fixent le décalage. Pour superposer deux éléments, passez en *Absolute* et donnez un **Z-index** supérieur à celui de l'élément qui doit rester dessous.

:::caution[Sticky et débordement]
Le mode **Sticky** repose sur le CSS : il ne fonctionne pas si le conteneur parent a son **Overflow** réglé sur *Hidden*.
:::

### Typography

La section **Typography** affiche par défaut la **police** (*Font family*), l'**épaisseur** (*Font weight*), la **taille** (*Font size*), l'**alignement** et la **couleur du texte**. Le lien **Show more** ajoute l'interligne, l'espacement des lettres et des mots, la décoration du texte (souligné, barré), la casse (majuscules, minuscules), l'italique, et le contour du texte.

### Background

La section **Background** accepte une **couleur**, un **dégradé** (*Gradient*, linéaire ou radial, avec autant de couleurs que vous voulez) ou une **image**. On peut **empiler plusieurs couches** : par exemple une image, avec par-dessus un dégradé semi-transparent pour assombrir.

Pour une image, on règle sa **taille** (*Auto, Cover, Contain*, personnalisée), sa **position**, sa **répétition**, et son **attachement** (*Fixed* ou *Scroll*) : avec *Fixed*, l'image reste en place pendant le défilement.

### Border

La section **Border** règle l'**épaisseur**, la **couleur** et le **type** de bordure (continue, tirets, pointillés…), ainsi que le **rayon** des coins pour les arrondir. Deux boutons permettent d'avoir des valeurs différentes pour chaque côté (*Adjust borders*) ou chaque coin (*Adjust corners*).

### Effects

La section **Effects** regroupe :

- **Box shadow** : une ou plusieurs ombres (couleur, décalages, flou, étalement, intérieure ou extérieure) ;
- **Opacity** : la transparence de l'élément ;
- **Filters** : flou, luminosité, contraste, niveaux de gris, sépia, etc. ;
- **Transform** : déplacer, agrandir, tourner ou incliner l'élément ;
- **Transition** : la durée du passage d'un état à un autre (200 ms par défaut) ;
- **Blend modes** : mélanger l'élément avec ce qui est derrière lui.

## 6. Les classes

C'est le cœur de l'éditeur V4. Une **classe** est un ensemble de réglages de style, que l'on peut appliquer à autant d'éléments que l'on veut.

![Les classes d'un élément et leur ordre de priorité](../../../../assets/s1/elementor-v4/03-classes-priorite.svg)

### Local ou globale

| | Classe **local** | Classe **globale** |
|---|---|---|
| **Existe** | Pour chaque élément, automatiquement | Quand vous la créez |
| **S'applique à** | Cet élément seul | Tous les éléments qui l'utilisent |
| **Usage** | Les exceptions, le style particulier à un élément | Les styles répétés : titres, boutons, cartes… |
| **Priorité** | Toujours la plus haute | Selon sa place dans la liste |

Quand vous réglez une option dans l'onglet **Style** sans avoir ajouté de classe, vous modifiez la classe **local** de l'élément.

### Créer et appliquer une classe

Le champ **Classes**, en haut de l'onglet **Style**, liste les classes de l'élément.

1. **Créer** : dans le champ **Classes**, tapez un nom, puis choisissez **Create a new class**. Réglez ensuite le style dans les sections de l'onglet.
2. **Convertir un style local en classe globale** : cliquez sur les trois points (**…**) à côté de *local*, puis sur **Convert to global class**. C'est pratique quand on a réussi un style sur un élément et qu'on veut le réutiliser.
3. **Appliquer à un autre élément** : sélectionnez l'élément, cliquez dans le champ **Classes** et choisissez la classe dans la liste.
4. **Retirer une classe** : trois points à côté de la classe, puis **Remove**. La classe est retirée de cet élément seulement.

:::tip[Donnez des noms parlants]
Nommez une classe d'après son **rôle** (`titre-section`, `bouton-principal`, `carte-produit`) et non d'après son apparence (`gros-rouge`) : si la charte change, le nom reste vrai.
:::

### Le gestionnaire de classes

Le **Class Manager** liste toutes les classes globales du site. On y accède depuis l'icône **Design System** de la barre du haut (onglet **Classes**), ou depuis l'icône du gestionnaire dans l'onglet **Style**.

:::note[Enregistrez la page d'abord]
Le gestionnaire ne s'ouvre pas tant que la page n'a pas été enregistrée.
:::

Il permet de :

- **renommer** une classe (le changement s'applique partout où elle est utilisée) ;
- **supprimer** une classe : tous les éléments qui l'utilisent perdent ce style, donc vérifiez avant ;
- **réordonner** les classes par glisser-déposer, ce qui règle leur priorité ;
- **chercher** une classe par son nom, voir **où elle est utilisée** (icône cible), ou filtrer les classes **Unused** (inutilisées), **Empty** (vides) et **On this page** (de la page en cours).

### Quand deux classes se contredisent

Un élément peut porter plusieurs classes. Si deux d'entre elles règlent la même propriété (par exemple la couleur du texte), il faut un arbitre :

- la classe **la plus à gauche** dans le champ **Classes** l'emporte ;
- la classe **local** est toujours en première position, donc elle gagne toujours ;
- dans le **Class Manager**, une classe placée **plus haut** dans la liste prend le dessus sur une classe placée plus bas.

Pour vous y retrouver, l'onglet **Style** affiche des **pastilles de couleur** à côté de chaque réglage. Cliquer sur une pastille ouvre une fenêtre qui indique quelles classes se contredisent, et les valeurs non appliquées y sont barrées.

![Les pastilles de couleur et leur signification](../../../../assets/s1/elementor-v4/04-indicateurs-couleur.svg)

:::caution[Évitez les conflits]
Un conflit entre classes n'est pas une erreur, mais il rend le résultat difficile à prévoir. Gardez des classes simples, qui ne règlent pas les mêmes propriétés, et utilisez *local* pour les vraies exceptions.
:::

## 7. Les états : survol, focus, actif

Une classe peut avoir plusieurs **états**, qui décrivent l'apparence de l'élément selon l'action du visiteur :

| État | Quand il s'applique |
|---|---|
| **Hover** | Quand la souris survole l'élément. |
| **Focus** | Quand l'élément est sélectionné (clic ou navigation au clavier). |
| **Active** | Pendant le clic ou l'interaction. |
| **Selected** | Pour un onglet (*Tabs*), quand il est affiché. |

Pour modifier un état :

1. Sélectionnez l'élément, ouvrez l'onglet **Style**.
2. Dans le champ **Classes**, cliquez sur les trois points (**…**) à côté de la classe à modifier, puis choisissez l'état.
3. L'état s'affiche en **vert** (classe globale) ou en **rose** (classe locale) : vous modifiez bien cet état.
4. Réglez les sections de l'onglet **Style** comme d'habitude : ces valeurs ne s'appliqueront qu'à cet état.

:::tip[Un bouton qui réagit]
Pour un bouton : définissez son style normal, puis passez à l'état **Hover** et changez simplement la couleur de fond. Combiné à la section **Transition** (dans *Effects*), le changement se fait en douceur.
:::

## 8. Les variables

Une **variable** est une **valeur nommée** que l'on réutilise : par exemple `couleur-principale` ou `police-titres`. Si on change la valeur de la variable, tout ce qui l'utilise est mis à jour sur le site.

![Variables, classes et éléments : trois niveaux de réutilisation](../../../../assets/s1/elementor-v4/05-variables-classes-elements.svg)

Les variables prennent en charge la **police** (*font family*) et la **couleur de texte** ; la **taille** est réservée à la version Pro. Cette liste s'élargit au fil des versions d'Elementor.

**Créer une variable** :

1. Dans l'onglet **Style** d'un élément, ouvrez un champ compatible (par exemple **Typography**, puis **Font family**).
2. Cliquez sur l'**icône de variable** à côté du champ.
3. Cliquez sur **Create a variable** (ou sur le **+** s'il en existe déjà).
4. Donnez-lui un **nom** et une **valeur**, puis cliquez sur **Save**. La variable est enregistrée tout de suite, sans qu'il soit besoin de publier la page.

**Utiliser une variable** : cliquez sur l'icône de variable d'un champ et choisissez-la dans la liste.

**Modifier une variable** : depuis l'icône **Design System** de la barre du haut, dans la bibliothèque des variables, ou depuis le champ lui-même (icône de crayon).

:::tip[Variables et classes]
Une classe peut utiliser des variables. Par exemple, la classe `titre-section` utilise la variable `police-titres`. Changer la variable met à jour la classe, et donc tous les titres du site.
:::

Dans ce cours, les couleurs et les polices de votre charte se définissent **uniquement** avec des variables et des classes.

## 9. Le responsive

![Les réglages se transmettent de l'ordinateur au mobile](../../../../assets/s1/elementor-v4/06-responsive-cascade.svg)

Dans la barre du haut de l'éditeur, l'icône du **mode responsive** (*Responsive Mode*) permet de basculer entre l'ordinateur, la tablette et le mobile. Contrairement à l'éditeur classique, **toutes les options** de l'onglet **Style** peuvent être réglées pour chaque appareil.

Le principe est celui de la **cascade** : on règle d'abord pour l'ordinateur, et les valeurs sont **héritées** par les appareils plus petits. On ne modifie, dans un mode donné, que ce qui doit changer. Les réglages faits en mode Mobile ne touchent pas la version ordinateur.

Si une valeur a été remplacée pour un appareil, la pastille de couleur du réglage permet de voir la valeur de l'ordinateur, barrée.

Les exemples classiques de réglages à adapter sur mobile :

- passer la **Direction** d'un conteneur de **Row** à **Column** pour que les blocs s'empilent ;
- réduire la **taille de police** des grands titres ;
- diminuer les **marges** et les espaces (**Gaps**) ;
- **masquer** un élément secondaire avec **Display : None**.

:::note[Points de rupture]
Par défaut, la tablette correspond aux écrans de 1024 px ou moins, et le mobile à ceux de 767 px ou moins. Ces valeurs se modifient dans les réglages du site (section **Layout** > **Breakpoints**), et peuvent varier selon la configuration de votre site.
:::

## 10. Une méthode de travail

Pour une page ou un site propre, travaillez dans cet ordre :

1. **Posez la structure** avec des conteneurs (*Div Block* pour du simple, *Flexbox* pour de l'alignement, *Grid* pour une grille), puis les éléments de contenu.
2. **Créez vos variables** : couleurs de la charte, polices.
3. **Créez vos classes globales** pour tout ce qui se répète : titre de section, texte courant, bouton, carte. Utilisez vos variables dedans.
4. **Appliquez les classes** aux éléments.
5. Ajoutez un **style local** uniquement pour les exceptions.
6. Réglez les **états** (survol des boutons et des liens).
7. **Vérifiez en mode Tablette puis Mobile**, et corrigez ce qui doit l'être.
8. **Publiez**.

### Exemple fil rouge : une section d'accueil

1. Ajoutez un **Flexbox**. Dans **Style** > **Layout**, réglez la **Direction** sur **Column**, un **Gap** de 16 px, et dans **Spacing** un **padding** généreux. Dans **Background**, ajoutez une image.
2. Dedans, ajoutez un **Heading**, un **Paragraph** et un **Button**.
3. Sur le **Heading**, réglez la taille, l'épaisseur et la couleur dans **Typography**. Puis, dans le champ **Classes**, utilisez les trois points à côté de *local* et choisissez **Convert to global class**. Renommez-la `titre-section` dans le **Class Manager**.
4. Ajoutez un deuxième **Heading** plus bas dans la page et appliquez-lui la classe `titre-section` : il a le même style, sans aucun réglage.
5. Sur le **Button**, définissez son style, puis passez à l'état **Hover** pour changer sa couleur de fond.
6. Passez en mode **Mobile** et réduisez la taille du titre.
7. Modifiez la classe `titre-section` (changez la couleur) : tous les titres qui l'utilisent changent en même temps.

## Voir un exemple en ligne

Une page de démonstration, construite avec l'éditeur V4, est consultable ici : [Le mont Fuji](https://demo.david-trannoy.fr/le-mont-fuji/). Vous pouvez la parcourir comme un visiteur, puis la comparer avec ce que vous construisez : mise en page, titres, boutons, version mobile.

## Pour aller plus loin

La documentation officielle d'Elementor (en anglais) détaille chaque point :

- [Différences entre l'éditeur V3 et V4](https://elementor.com/help/what-are-the-differences-between-the-elementor-editor-3-x-and-v4/)
- [Classes dans Elementor](https://elementor.com/help/classes-in-elementor-2/)
- [Le gestionnaire de classes](https://elementor.com/help/the-elementor-editor-class-manager/)
- [Prioriser des styles en conflit](https://elementor.com/help/prioritize-conflicting-styles/)
- [Les états des éléments](https://elementor.com/help/element-states/)
- [Les variables](https://elementor.com/help/variables/)

## À retenir

:::note[L'essentiel]
- L'éditeur V4 style les éléments avec des **classes**, comme en CSS.
- Chaque élément a **2 onglets** : **General** (son contenu) et **Style** (huit sections, toujours les mêmes).
- Chaque élément a une classe **local** ; les styles qui se répètent se mettent dans des **classes globales**.
- En cas de conflit, la classe **la plus à gauche** gagne, et **local** gagne toujours.
- Les **variables** stockent des valeurs (police, couleur) réutilisables partout.
- Les **états** (hover, focus, active) se règlent sur une classe, pas sur un élément à part.
- Le **responsive** se règle pour chaque appareil, avec héritage depuis l'ordinateur.
:::

:::caution[Les pièges]
- Un **lien** posé sur un conteneur rend ses enfants non cliquables.
- **Sticky** ne fonctionne pas si le parent est en *Overflow : Hidden*.
- **Supprimer** une classe globale retire ce style de tous les éléments qui l'utilisent.
- Il n'y a **pas de bouton de réinitialisation** : pour revenir en arrière, utilisez l'annulation (Ctrl+Z) ou l'historique de l'éditeur.
- **Pas de HTML libre** dans les éléments V4.
:::
