---
title: "Séance 5 · Charte et wireframe"
description: "Passer du brief au plan du portfolio : une charte simple dont chaque choix est justifié, puis le wireframe détaillé de la page d'accueil."
objectifs:
- Définir une charte simple (couleurs et polices) au service de son positionnement
- Justifier chacun de ses choix graphiques
- Dessiner le wireframe détaillé de sa page d'accueil, version ordinateur et mobile
- Tester sa page d'accueil auprès d'un autre étudiant
prerequis:
- "Le brief de votre portfolio, déposé avant cette séance ([Séance 1](/cours/2a-comor/seance-1/))"
- "[Le wireframe](/cours/boite-a-outils/conception/wireframe/)"
livrable: "Charte justifiée et wireframe détaillé de la page d'accueil, dans un nouveau document"
sidebar:
  label: "Séance 5 · Charte et wireframe"
  order: 5
---

Votre brief dit **qui vous êtes**, **à qui vous vous adressez** et **ce que vous voulez montrer**. Aujourd'hui, vous le transformez en deux documents qui serviront de plan pour construire le site à la séance 6 :

- une **charte** simple : vos couleurs et vos polices, chacune justifiée ;
- le **wireframe détaillé** de votre page d'accueil.

Gardez votre brief ouvert pendant toute la séance : chaque choix d'aujourd'hui doit pouvoir s'y rattacher.

## 1. Repartir du brief

Avant de choisir une couleur, relisez trois points de votre brief :

| Point du brief | La question pour la charte |
|---|---|
| **Pour qui** | Qu'attend ce visiteur ? Une agence créative et une collectivité n'ont pas les mêmes codes. |
| **Mon message** | Quelle impression votre accroche doit-elle laisser : sérieux, créativité, proximité, dynamisme… ? |
| **Mon audit** | Qu'avez-vous aimé, ou évité, dans les portfolios que vous avez analysés ? |

Notez **trois adjectifs** qui décrivent l'impression que votre portfolio doit donner (par exemple : *rigoureux, chaleureux, accessible*). Ils guideront tous vos choix, et serviront à les justifier.

## 2. Une charte simple

On vous demande une charte **simple** : peu d'éléments, bien choisis, et appliqués partout. Elle tient en six valeurs, qui deviendront vos **variables** dans Elementor (voir [Variables & classes](/cours/boite-a-outils/mise-en-page/variables-classes/)).

| Élément | Rôle | Conseil |
|---|---|---|
| **Couleur principale** | La couleur de votre identité : titres, éléments forts | Elle porte vos trois adjectifs |
| **Couleur secondaire** | Les fonds de sections, pour alterner les lignes | Souvent une teinte très claire, ou un neutre |
| **Couleur d'accent** | Les boutons et les liens importants | Réservée aux **actions** : l'œil va directement à « Voir mes projets » |
| **Couleur du texte** | Le texte courant | Un gris très foncé est plus doux que le noir pur |
| **Police des titres** | Les titres et l'accroche | Elle donne le caractère |
| **Police du texte** | Les paragraphes | Elle doit être **très lisible**, même en petit |

Pour les couleurs, notez les **codes hexadécimaux** (par exemple `#1E3A5F`). Pour les polices, choisissez-les sur [Google Fonts](https://fonts.google.com/) : elles sont toutes disponibles dans Elementor.

:::caution[Deux polices au maximum]
Une police pour les titres, une pour le texte, ou une seule pour les deux. Au-delà, la page devient confuse. Utilisez plutôt les **graisses** (normal, gras) et les **tailles** pour hiérarchiser.
:::

### Vérifier la lisibilité

Un texte peu contrasté fatigue, et certains visiteurs ne peuvent pas le lire du tout. Vérifiez chaque couple **texte / fond** de votre charte avec un vérificateur de contraste, celui d'[Adobe Color](https://color.adobe.com/create/color-contrast-analyzer) ou celui de [WebAIM](https://webaim.org/resources/contrastchecker/) : le rapport doit être d'au moins **4,5:1** pour le texte courant. Vérifiez aussi le texte de vos boutons sur la couleur d'accent.

### Des outils pour chercher

- [Adobe Color](https://color.adobe.com/) : construire une palette à partir d'une couleur (harmonies), ou l'extraire d'une image, et récupérer les codes.
- [Coolors](https://coolors.co/) : générer et ajuster une palette rapidement.
- [Google Fonts](https://fonts.google.com/) : tester les polices avec votre propre accroche (champ de prévisualisation), et voir les associations proposées.
- Votre **veille** : les couleurs et les polices des portfolios que vous avez aimés sont un bon point de départ, à adapter.

:::tip[Et le logo ?]
Il n'est pas demandé. Votre **prénom et votre nom**, écrits dans la police des titres, font un très bon logo pour un portfolio.
:::

## 3. Justifier ses choix

Une charte **justifiée** explique, pour chaque élément, **pourquoi** ce choix sert votre positionnement. Une ou deux phrases suffisent, mais elles doivent renvoyer à votre brief : votre cible, votre message, vos adjectifs.

:::note[Une justification qui compte]
Avec le brief et le wireframe, la charte fait partie du **dossier de conception**, qui est noté. La **justification de vos choix** y compte autant que les choix eux-mêmes.
:::

| Choix | Justification faible | Justification solide |
|---|---|---|
| Bleu marine en couleur principale | « J'aime le bleu. » | « Je vise la communication institutionnelle : un bleu sobre inspire le sérieux et reste lisible en titre. » |
| Orange en couleur d'accent | « Ça fait joli. » | « Une seule couleur vive, réservée aux boutons : elle guide le recruteur vers mes projets et mon contact. » |
| Police de titres arrondie | « Elle est originale. » | « Ses formes rondes traduisent la proximité, un de mes trois adjectifs, sans nuire à la lisibilité. » |

### Présenter sa charte

Présentez votre charte sur **une seule planche** (une page de votre document) :

- les **couleurs** en pastilles, avec leur rôle et leur code ;
- les **polices**, avec un exemple : votre accroche dans la police des titres, un court paragraphe dans la police du texte ;
- un **bouton** dans la couleur d'accent, avec son état au survol ;
- vos **trois adjectifs** et la **justification** de chaque choix.

## 4. Le wireframe détaillé de la page d'accueil

Votre brief contient un ou deux premiers croquis. Il s'agit maintenant d'en faire un wireframe **détaillé** : un plan assez précis pour que quelqu'un d'autre puisse construire la page sans vous poser de questions.

Suivez la fiche [Le wireframe](/cours/boite-a-outils/conception/wireframe/) : son contenu attendu, ses conventions de dessin, et ses cinq gabarits si vous voulez un point de départ. Les gabarits ne sont **pas imposés** : choisissez celui qui sert votre positionnement, adaptez-le, ou partez d'une page blanche.

Votre wireframe doit montrer :

- **toutes les lignes** de la page, de l'en-tête au pied de page, avec leur nom dans la marge ;
- le **menu**, avec le nom des vraies pages de votre arborescence ;
- votre **accroche** et les vrais titres, rédigés ;
- l'emplacement et le contenu des **images** ;
- les **boutons** avec leur libellé, et des **annotations** pour ce qui ne se voit pas (où mène un bouton, quels projets sont mis en avant) ;
- une **version mobile**, ou au moins l'ordre d'empilement des blocs.

:::caution[Le wireframe reste en gris]
La charte et le wireframe sont **deux documents séparés**. Ne mettez pas vos couleurs dans le wireframe : on doit y voir la structure, pas l'apparence. Les deux se rejoindront à l'intégration, en séance 6.
:::

## 5. Mise en pratique

1. Relisez votre brief, et notez vos trois adjectifs.
2. Construisez votre charte, vérifiez les contrastes, et rédigez les justifications.
3. Dessinez le wireframe détaillé de votre page d'accueil, puis sa version mobile.

:::caution[Sans IA]
La charte et le wireframe sont **votre propre réflexion** : l'usage de l'IA générative y est interdit (voir [Ressources & contact](/cours/2a-comor/ressources/)).
:::

## À retenir

:::note[L'essentiel]
- Chaque choix de la charte se rattache au **brief** : votre cible, votre message, vos trois adjectifs.
- Une charte simple : **quatre couleurs** (principale, secondaire, accent, texte) et **deux polices au maximum**.
- La couleur d'accent est **réservée aux actions** : boutons et liens importants.
- Le **contraste** texte / fond se vérifie : au moins 4,5:1.
- Le wireframe détaillé est un **plan en gris**, ligne par ligne, avec les vrais titres et des annotations.
:::

:::caution[Les pièges]
- Une justification qui parle de goût (« j'aime ») au lieu de parler du visiteur.
- Trop de couleurs vives : plus rien ne ressort, et surtout pas les boutons.
- Un texte gris clair sur fond blanc, élégant mais illisible.
- Trois ou quatre polices différentes.
- Un wireframe en couleurs, avec des photos : on ne voit plus la structure.
- Oublier la version mobile.
:::

## Objectifs à la fin de la séance

- [ ] Mes trois adjectifs sont notés, et ils découlent de mon brief.
- [ ] Ma charte tient sur une planche : quatre couleurs avec leurs codes, une ou deux polices, un bouton et son survol.
- [ ] Chaque choix de ma charte est justifié par rapport à ma cible et à mon message.
- [ ] Les contrastes texte / fond sont vérifiés.
- [ ] Le wireframe détaillé de ma page d'accueil est dessiné, avec sa version mobile (je le termine chez moi si besoin, avant la séance 6).

:::note[Livrable]
- La **charte justifiée** et le **wireframe détaillé** de votre page d'accueil, dans un **nouveau document** (Google Docs, Word ou PDF), distinct du brief.
- **Dépôt** : **avant la séance 6**, le lien vers le document, dans la colonne correspondante du tableur de suivi (lien dans [Ressources & contact](/cours/2a-comor/ressources/)).
:::
