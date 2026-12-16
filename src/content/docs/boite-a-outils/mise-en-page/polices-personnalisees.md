---
title: Utiliser ses propres polices
description: "Ajouter une police à Elementor avec l'extension Custom Fonts : licence, fichiers, variables, et chargement des polices Google sans passer par Google."
prerequis:
- "Elementor installé et activé"
- "[Variables & classes](/cours/boite-a-outils/mise-en-page/variables-classes/) : les variables `police-titres` et `police-texte`"
sidebar:
  label: Polices personnalisées
  order: 7
---

Elementor propose toutes les polices **Google Fonts**. Mais la charte d'un client ou votre propre identité peut demander une police qui n'y est pas. L'extension gratuite **Custom Fonts** permet alors de l'ajouter.

## 1. En avez-vous besoin ?

| Votre police… | Que faire ? |
|---|---|
| est sur [Google Fonts](https://fonts.google.com/) | Rien à ajouter : choisissez-la dans la liste d'Elementor. Lisez seulement la [partie 6](#6-les-polices-google-et-le-rgpd) |
| a été achetée, fournie par un client ou téléchargée ailleurs | Suivez cette fiche |

## 2. Vérifier la licence

Avoir le fichier d'une police ne donne pas le droit de la mettre en ligne. Cherchez la licence sur le site d'origine ou dans le dossier téléchargé (souvent un fichier `license.txt` ou `OFL.txt`), et vérifiez deux points :

- **L'usage sur le web** (*webfont*) est autorisé. Une licence « bureau » (*desktop*) couvre les documents et les images, pas un site.
- **L'usage commercial** est autorisé, si le site est celui d'un client ou sert à votre activité. La mention *personal use only* l'interdit.

| Source | À savoir |
|---|---|
| [Google Fonts](https://fonts.google.com/) | Polices libres, y compris pour un usage commercial |
| [Fontshare](https://www.fontshare.com/) | Polices gratuites, y compris pour un usage commercial, avec les fichiers web |
| Sites de polices gratuites (DaFont…) | La licence change à chaque police : lisez-la avant de télécharger |
| Adobe Fonts | Les fichiers ne peuvent pas être installés sur votre site : cette méthode ne convient pas |

## 3. Préparer les fichiers

**Le format.** Choisissez le **`.woff2`**, conçu pour le web : il est bien plus léger que les autres. Custom Fonts accepte aussi `.woff`, `.ttf` et `.otf`. Si vous n'avez qu'un `.ttf` ou un `.otf`, convertissez-le avec un outil comme [Transfonter](https://transfonter.org/), à condition que la licence l'autorise.

**Les graisses.** Chaque graisse (normal, gras…) et chaque italique est **un fichier séparé**, que le visiteur télécharge. Ne gardez que ce que vous utilisez :

| Usage | Graisses utiles |
|---|---|
| Titres | Une seule, par exemple **700 Gras** |
| Texte courant | **400 Normal** et **700 Gras**, plus l'italique si vous vous en servez |

**Les accents.** Beaucoup de polices gratuites n'ont pas les lettres accentuées. Le navigateur les remplace alors par celles d'une autre police :

![La même police affiche bien « Portfolio 2026 », mais les lettres accentuées de « L'été à Noël, déjà fêté » apparaissent dans une autre police](../../../../assets/boite-a-outils/polices/01-accents-manquants.png)

Avant d'adopter une police, testez-la avec une vraie phrase : `L'été à Noël, déjà fêté : ça, « Œuvre » ! 20 €`.

## 4. Ajouter la police avec Custom Fonts

**Installer l'extension :** dans **Extensions > Ajouter une extension**, cherchez **Custom Fonts** (de **Brainstorm Force**), installez-la, puis activez-la.

**Ajouter la police :**

1. Ouvrez **Apparence > Polices personnalisées**, puis cliquez sur **Ajouter une nouvelle police**.
2. Restez sur **Polices locales** : ce sont vos propres fichiers.
3. Saisissez le **nom de la police**. C'est celui que vous retrouverez dans Elementor.
4. Choisissez le **fichier** de la première graisse, puis indiquez la **graisse** et le **style** qui lui correspondent (`Roboto-Bold.woff2` : 700 Gras, style normal).
5. Pour chaque autre graisse, ajoutez une **variante** à la même police, avec son fichier.
6. Dans les **options avancées**, réglez **Affichage de police** sur **swap** : le texte reste lisible pendant que la police se charge.
7. Vérifiez l'aperçu, puis **enregistrez** la police.

:::tip[Une police, plusieurs variantes]
N'ajoutez pas `MaPolice-Regular` et `MaPolice-Bold` comme deux polices différentes. Créez **une seule police** `MaPolice` avec deux variantes : dans Elementor, il suffira de changer la graisse.
:::

## 5. L'utiliser dans Elementor

Si l'éditeur était déjà ouvert, rechargez-le. Votre police apparait en haut de la liste, dans le groupe **Personnalisé**.

**Avec les éléments V4 :** choisissez-la comme valeur de vos **variables** `police-titres` ou `police-texte`. Toutes les classes qui utilisent ces variables suivent (voir [Les variables](/cours/boite-a-outils/mise-en-page/variables-classes/)).

**Avec les widgets classiques :** ils n'utilisent pas les variables. Choisissez aussi la police dans les **Réglages du site** d'Elementor, partie **Polices globales** (voir [Et les widgets classiques ?](/cours/boite-a-outils/mise-en-page/variables-classes/#5-et-les-widgets-classiques-)).

Dans les deux cas, réglez une **graisse que vous avez vraiment ajoutée**. Si vous demandez du 700 alors que seul le 400 existe, le navigateur épaissit les lettres lui-même, et le résultat est souvent grossier.

## 6. Les polices Google et le RGPD

Par défaut, Elementor charge les polices Google **depuis les serveurs de Google**. Chaque visiteur leur transmet alors son **adresse IP**, qui est une donnée personnelle. La solution : copier les polices sur votre propre site. Elementor sait le faire tout seul, sans extension :

1. Dans l'administration, ouvrez les **Réglages** d'Elementor, onglet **Performance**.
2. Réglez **Charger les polices Google localement** sur **Activer**.
3. Enregistrez, puis videz le **cache** du site.

**Pour vérifier :** ouvrez le site en navigation privée, faites un clic droit > **Afficher le code source de la page**, et cherchez (Ctrl+F) `fonts.googleapis.com`. Vous ne devez rien trouver.

:::note[Et l'onglet Polices Google de Custom Fonts ?]
Custom Fonts peut aussi copier des polices Google sur votre site. Avec Elementor, ce n'est pas suffisant : il continue de charger sa propre version depuis Google. Utilisez plutôt le réglage ci-dessus.
:::

:::tip[Supprimez les variables de police inutiles]
Elementor charge les polices de **toutes** vos variables, sur toutes les pages, même si aucun élément ne les utilise. Après vos essais, supprimez les variables de police dont vous ne vous servez plus.
:::

## À retenir

:::note[L'essentiel]
- Une police **Google Fonts** est déjà dans Elementor : pas besoin d'extension.
- Pour toute autre police, vérifiez d'abord que la **licence** autorise l'usage sur le web.
- Préférez le format **`.woff2`**, et n'ajoutez que les **graisses utilisées**.
- Dans Elementor, la police s'utilise à travers vos **variables**, dans le groupe **Personnalisé**.
- Activez **Charger les polices Google localement** pour respecter le RGPD.
:::

:::caution[Les pièges]
- Choisir une police sans tester les **accents**.
- Demander une **graisse** qui n'a pas été ajoutée : le navigateur en fabrique une fausse.
- Se tromper de graisse en ajoutant un fichier : le gras s'affiche à la place du normal.
- Ajouter toutes les graisses « au cas où » : chaque fichier utilisé ralentit la page.
- Désactiver Custom Fonts une fois la police ajoutée : elle disparait du site.
- Vérifier le résultat sur son propre ordinateur alors que la police y est **installée** : elle s'affiche même si le site ne la charge pas. Testez aussi sur un téléphone.
:::
