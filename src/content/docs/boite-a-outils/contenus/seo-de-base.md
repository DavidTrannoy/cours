---
title: SEO de base
description: "Les réglages de référencement naturel à faire sur chaque page d'un site WordPress : titre, méta description, titres, adresse, images, liens et indexation."
sidebar:
  label: SEO de base
  order: 2
---

Le **SEO** (*Search Engine Optimization*, ou **référencement naturel**) regroupe tout ce qui aide une page à apparaître, gratuitement, dans les résultats des moteurs de recherche.

Les moteurs de recherche **parcourent** les sites (le *crawl*), **enregistrent** leurs pages (l'*indexation*), puis les **classent** pour chaque recherche. Cette fiche liste les réglages à faire sur chaque page pour qu'elle soit bien comprise et bien présentée.

## 1. Une page, un sujet, un mot-clé

Chaque page répond à **une** intention de recherche et cible **un mot-clé principal**, accompagné de quelques variantes. Deux pages qui visent le même mot-clé se font concurrence.

| Page | Mot-clé principal |
|---|---|
| Accueil d'un portfolio | *graphiste Besançon* |
| Page d'un projet | *identité visuelle festival* |
| Page « À propos » | *parcours BUT Information-Communication* |

Pour choisir ce mot-clé :

- partez des mots que votre visiteur taperait dans Google, pas de votre jargon ;
- préférez une expression précise de 3 mots ou plus (*identité visuelle festival* plutôt que *graphisme*) : moins de concurrence, et des visiteurs qui cherchent exactement ce que vous proposez ;
- vérifiez qu'il est réellement recherché, en tapant le début de l'expression dans Google : ses suggestions montrent ce que les internautes cherchent.

Ce mot-clé se retrouve ensuite aux emplacements que les moteurs lisent en priorité : les sections 2 à 5 de cette fiche.

## 2. Le titre SEO et la méta description

Ce sont les deux textes qu'affiche Google dans ses résultats : le **titre SEO** (balise `<title>`, en bleu) et la **méta description** (le texte gris en dessous). Ils décident du clic.

| | Rôle | Longueur |
|---|---|---|
| **Titre SEO** | Dire de quoi parle la page, avec le mot-clé **au début** | **60 caractères** environ |
| **Méta description** | Donner envie de cliquer : ce que le visiteur va trouver | **155 caractères** environ |

Au-delà, Google coupe le texte avec « … ».

:::note[Il faut une extension]
WordPress génère seul un titre (titre de la page + nom du site), mais pas de méta description. Installez l'extension gratuite **Yoast SEO** : sous chaque page, son encart propose les champs **Titre SEO**, **Slug** et **Méta description**, avec un aperçu du résultat dans Google.
:::

Si vous ne remplissez pas la méta description, Google prend un extrait de la page, souvent mal choisi.

## 3. Les titres de la page (H1, H2, H3…)

Les titres structurent la page comme le plan d'un exposé. Les moteurs et les lecteurs d'écran s'en servent pour comprendre son organisation.

- **Un seul H1 par page** : le titre principal, avec le mot-clé.
- Des **H2** pour les grandes parties, des **H3** pour les sous-parties d'un H2.
- On ne saute pas de niveau (pas de H4 directement sous un H2).
- On choisit le niveau pour la **structure**, jamais pour la taille du texte : la taille se règle avec une [classe](/cours/boite-a-outils/mise-en-page/variables-classes/).

:::caution[Le H1 dans Elementor]
Avec le thème Hello Elementor, le titre de la page WordPress s'affiche en H1 au-dessus du contenu. Si vous le masquez pour placer votre propre titre dans Elementor, réglez la **balise** de ce titre sur **H1** : par défaut, Elementor propose un H2. Vérifiez qu'il n'y a ni zéro, ni deux H1.
:::

## 4. L'adresse de la page (URL)

L'adresse doit être **courte**, **lisible** et contenir le mot-clé.

| ❌ À éviter | ✅ À préférer |
|---|---|
| `monsite.fr/?page_id=123` | `monsite.fr/identite-visuelle-festival/` |
| `monsite.fr/mon-projet-de-refonte-de-l-identite-visuelle-du-festival-2026/` | `monsite.fr/identite-visuelle-festival/` |

1. Une fois par site : **Réglages > Permaliens**, structure **Titre de la publication**. Sans ce réglage, WordPress peut produire des adresses du type `?p=123`.
2. Pour chaque page : raccourcissez le **slug** (la fin de l'adresse) dans les réglages de la page ou dans l'encart Yoast. En minuscules, sans accents, mots séparés par des tirets.

:::caution[Changer l'adresse d'une page publiée]
Modifier le slug d'une page déjà en ligne casse les liens qui pointaient vers elle (menus, autres pages, partages). Fixez l'adresse **avant** de publier.
:::

## 5. Le texte, les images et les liens

- **Le texte** : le mot-clé apparaît dans le **premier paragraphe**, puis naturellement, avec ses synonymes. On écrit pour le lecteur d'abord.
- **Les images** : un nom de fichier descriptif et un texte alternatif (voir [Images pour le web](/cours/boite-a-outils/contenus/images-web/)). Une page légère se charge vite, ce qui compte aussi pour le classement.
- **Les liens internes** : reliez vos pages entre elles, avec un **texte de lien qui dit où il mène** (« voir le projet d'identité visuelle du festival ») plutôt que « cliquez ici » ou « en savoir plus ».

## 6. Laisser Google indexer le site

- Pendant la construction, la case **Demander aux moteurs de recherche de ne pas indexer ce site** (**Réglages > Lecture**) reste cochée.
- À la mise en ligne définitive, **décochez-la** : sinon, le site n'apparaîtra jamais dans les résultats.
- Yoast SEO crée automatiquement un **plan du site** (*sitemap*), la liste des pages à indexer, à l'adresse `monsite.fr/sitemap_index.xml`.

:::note[Les sites de cours]
Les sites d'exercice et de SAÉ ne doivent **pas** être indexés : la case reste cochée. On ne la décoche que pour un site réel, comme votre portfolio.
:::

:::tip[Pour aller plus loin]
**Google Search Console** (gratuit) permet de déclarer votre site à Google, de lui envoyer votre plan du site et de voir sur quelles recherches vos pages apparaissent. L'indexation d'un nouveau site prend de quelques jours à quelques semaines.
:::

## 7. Vérifier

- **L'analyse Yoast** : les pastilles signalent les oublis (méta description vide, mot-clé absent du titre…). C'est un aide-mémoire, pas un objectif : inutile de viser le vert partout au prix d'un texte artificiel.
- **La structure des titres** : une extension de navigateur comme **HeadingsMap** affiche le plan H1, H2, H3 de la page.
- **L'indexation** : une fois le site en ligne depuis quelques jours, tapez `site:monsite.fr` dans Google pour voir les pages indexées.

## À retenir

:::note[L'essentiel]
- **Une page = un sujet = un mot-clé principal.**
- Un **titre SEO** (60 caractères environ, mot-clé au début) et une **méta description** (155 caractères environ) pour chaque page, avec **Yoast SEO**.
- **Un seul H1** par page, puis des H2 et H3 dans l'ordre, choisis pour la structure et non pour la taille.
- Une **adresse** courte et lisible, fixée avant de publier.
- Des images légères avec texte alternatif, et des **liens internes** au texte explicite.
- L'**indexation** s'active à la mise en ligne définitive, jamais sur un site d'exercice.
:::

:::caution[Les pièges]
- Deux H1, ou aucun, parce que le titre Elementor est resté en H2.
- Choisir H2 ou H3 pour la taille du texte.
- Laisser la méta description vide.
- Bourrer les titres et le texte de mots-clés.
- Oublier de décocher la case d'indexation au moment de la mise en ligne du portfolio.
:::
