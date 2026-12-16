---
title: Mentions légales & RGPD
description: "Les obligations légales d'un site public : la page mentions légales, les données personnelles du formulaire de contact et les cookies."
sidebar:
  label: Mentions légales & RGPD
  order: 3
---

Dès qu'un site est **public**, quelques obligations légales s'appliquent, même pour un site personnel ou un portfolio. Elles tiennent en trois points :

1. une page **mentions légales**, qui dit qui édite et qui héberge le site ;
2. une information sur les **données personnelles** collectées (le RGPD), dès qu'il y a un formulaire ;
3. le **consentement aux cookies**, seulement si le site utilise des cookies de suivi.

:::note[Les sites d'exercice]
Les sites d'exercice et de SAÉ ne sont pas indexés et ne sont pas de vrais sites publics. Ils portent seulement la mention pédagogique demandée dans les consignes de l'exercice. Cette fiche concerne les sites réels, comme votre portfolio.
:::

## 1. La page mentions légales

C'est une page à part, accessible depuis le **pied de page** de toutes les pages (voir [En-tête, pied de page & menus](/cours/boite-a-outils/mise-en-page/en-tete-pied-menus/)).

Son contenu dépend de votre situation :

| | Site personnel (portfolio d'étudiant) | Site professionnel (auto-entrepreneur, entreprise) |
|---|---|---|
| **Éditeur** | Vos nom et prénom, un moyen de contact (adresse e-mail). Vous pouvez **ne pas publier votre adresse postale** : vous l'avez déjà communiquée à l'hébergeur. | Nom ou raison sociale, adresse, e-mail, téléphone, numéro SIRET |
| **Directeur de la publication** | Vous | Le responsable légal |
| **Hébergeur** | Nom, adresse et téléphone de l'hébergeur | Nom, adresse et téléphone de l'hébergeur |

Ajoutez aussi :

- la **propriété intellectuelle** : les textes et les réalisations présentés sont les vôtres, et ne peuvent pas être réutilisés sans votre accord ;
- les **crédits** des images qui ne sont pas de vous (photographe, banque d'images).

:::caution[Les coordonnées de l'hébergeur]
Pour un site hébergé chez Infomaniak, recopiez le nom, l'adresse et le téléphone exacts depuis la page **mentions légales** du site d'Infomaniak. Ne les inventez pas, et vérifiez-les si vous changez d'hébergeur.
:::

### Un modèle à compléter

Pour un portfolio personnel :

```text
Mentions légales

Éditeur du site
Prénom Nom
Contact : prenom.nom@exemple.fr

Directeur de la publication
Prénom Nom

Hébergement
[Nom de l'hébergeur]
[Adresse de l'hébergeur]
[Téléphone de l'hébergeur]

Propriété intellectuelle
Les textes, visuels et réalisations présentés sur ce site sont la propriété
de Prénom Nom, sauf mention contraire. Toute reproduction sans autorisation
est interdite.

Crédits
Photographies : [auteur ou banque d'images, par exemple Unsplash].
```

## 2. Les données personnelles (RGPD)

Le **RGPD** (Règlement général sur la protection des données) s'applique dès que vous collectez une **donnée personnelle** : un nom, une adresse e-mail, un numéro de téléphone… Un simple formulaire de contact est donc concerné.

Vous devez **informer** le visiteur, au moment où il remplit le formulaire :

- **qui** collecte la donnée (vous) ;
- **pourquoi** (répondre à sa demande, et rien d'autre) ;
- **combien de temps** vous la gardez ;
- **ses droits** : accéder à ses données, les corriger, les faire supprimer, et comment vous contacter pour cela.

### La mention sous le formulaire

Placez une mention courte juste **sous le formulaire**, par exemple :

```text
Les informations saisies servent uniquement à répondre à votre message.
Elles ne sont ni transmises à des tiers, ni utilisées à d'autres fins, et
sont supprimées au bout d'un an. Vous pouvez demander à les consulter, les
corriger ou les supprimer en écrivant à prenom.nom@exemple.fr.
```

:::note[Et la case à cocher ?]
Pour un simple formulaire de contact, une case « J'accepte… » n'est **pas obligatoire** : la mention d'information suffit. Elle devient nécessaire si vous utilisez les données pour autre chose, par exemple une lettre d'information.
:::

### Bonnes pratiques

- Ne demandez que le **nécessaire** : un nom, une adresse e-mail et un message suffisent. Pas de téléphone ni d'adresse postale « au cas où ».
- **Supprimez** régulièrement les anciens messages, dans votre boîte mail et dans l'extension de formulaire, qui les enregistre souvent aussi.

### La page politique de confidentialité

WordPress prépare un brouillon de page **Politique de confidentialité** (**Réglages > Confidentialité**). Pour un portfolio, vous pouvez la remplacer par une section « Données personnelles » dans la page mentions légales, qui reprend les quatre points ci-dessus.

## 3. Les cookies

Un **cookie** est un petit fichier déposé dans le navigateur du visiteur. Certains sont nécessaires au fonctionnement du site, d'autres servent à suivre le visiteur.

| Type de cookie | Exemples | Consentement |
|---|---|---|
| **Nécessaires** | Connexion à l'administration, panier d'achat | Non |
| **Mesure d'audience, publicité, réseaux sociaux** | Google Analytics, vidéo YouTube intégrée, boutons de partage | **Oui** : bandeau de consentement obligatoire |

Pour un portfolio, le plus simple est de **ne pas déposer de cookies de suivi** : vous n'aurez alors pas besoin de bandeau.

- **Polices** : hébergez-les sur votre site, plutôt que de les charger depuis Google. Dans Elementor, activez le chargement local des polices Google (voir [Les polices Google et le RGPD](/cours/boite-a-outils/mise-en-page/polices-personnalisees/#6-les-polices-google-et-le-rgpd)).
- **Vidéos** : une vidéo YouTube intégrée dépose des cookies. Préférez une image cliquable qui mène à la vidéo, ou activez le mode de confidentialité renforcée de YouTube.
- **Statistiques** : si vous voulez mesurer votre audience, utilisez un outil sans cookies de suivi, ou ajoutez un bandeau de consentement (par exemple avec l'extension **Complianz**).

:::caution[Un bandeau, ça ne suffit pas]
Un bandeau de consentement doit permettre de **refuser** aussi facilement que d'accepter, et les cookies ne doivent être déposés **qu'après** l'accord du visiteur. Un simple message « En poursuivant votre navigation, vous acceptez les cookies » n'est pas conforme.
:::

## À retenir

:::note[L'essentiel]
- Tout site public a une page **mentions légales**, accessible depuis le pied de page : éditeur, directeur de la publication, hébergeur.
- Sur un site personnel, vous pouvez **ne pas publier votre adresse postale**.
- Un formulaire collecte des **données personnelles** : une mention sous le formulaire dit qui, pourquoi, combien de temps, et comment exercer ses droits.
- Pas de cookies de suivi, pas de bandeau : polices hébergées sur le site, pas de vidéo YouTube intégrée ni de statistiques avec cookies.
:::

:::caution[Les pièges]
- Copier les mentions légales d'un autre site, avec un éditeur ou un hébergeur qui ne sont pas les vôtres.
- Oublier le lien vers les mentions légales dans le pied de page.
- Demander plus de données que nécessaire dans le formulaire.
- Charger les polices depuis les serveurs de Google, ou intégrer une vidéo YouTube, sans bandeau de consentement.
:::
