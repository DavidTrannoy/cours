---
title: "Séance 4 · Formulaire de billetterie"
description: "Ajouter à la page monument un formulaire de billetterie qui envoie un e-mail de pré-réservation, avec Fluent Forms et WP Mail SMTP, puis tester l'e-mail sur Mail Tester."
objectifs:
- Concevoir un formulaire adapté à une réservation
- Créer le formulaire avec Fluent Forms et l'intégrer dans la page
- Envoyer un e-mail de confirmation au visiteur et une notification au site
- Fiabiliser l'envoi des e-mails avec WP Mail SMTP et le vérifier sur Mail Tester
prerequis:
- "[Séance 3 · Page monument (2/2)](/cours/2a-comor/seance-3/)"
- "[Mentions légales & RGPD](/cours/boite-a-outils/contenus/mentions-legales-rgpd/)"
livrable: "Formulaire de billetterie intégré à la page monument, et capture du score Mail Tester rendue avant la fin de la séance"
sidebar:
  label: "Séance 4 · Formulaire de billetterie"
  order: 4
---

Votre page monument donne envie de visiter : il faut maintenant permettre de **réserver**. Pendant cette séance, vous ajoutez un formulaire de billetterie. Quand un visiteur le remplit, il reçoit un **e-mail de pré-réservation** qui récapitule sa demande, et le site reçoit une notification.

C'est un exercice très concret : la plupart des sites d'organisations ont un formulaire (contact, inscription, réservation), et un e-mail qui arrive dans les courriers indésirables est un e-mail perdu.

Le formulaire est **noté à la fin de la séance**.

## 1. Concevoir le formulaire

Avant d'ouvrir l'outil, listez ce dont la billetterie a besoin. Un formulaire de réservation demande **le moins d'informations possible**, mais toutes celles qui sont nécessaires.

| Champ | Type | Obligatoire |
|---|---|---|
| Date de la visite | Date | Oui |
| Créneau | Liste déroulante (matin, après-midi… ou des horaires) | Oui |
| Nombre de billets plein tarif | Nombre (0 minimum) | Oui |
| Nombre de billets tarif réduit | Nombre (0 minimum) | Non |
| Nombre de billets enfant | Nombre (0 minimum) | Non |
| Nom et prénom | Nom | Oui |
| Adresse e-mail | E-mail | Oui |
| Téléphone | Téléphone | Non |
| Besoins particuliers (accessibilité, poussette…) | Texte long | Non |

Adaptez cette liste à votre monument : une visite guidée a des horaires précis, un site en plein air peut proposer un billet « journée »…

:::tip[Des libellés clairs]
Chaque champ a un **libellé** visible au-dessus (« Date de la visite »), pas seulement un texte d'exemple dans le champ, qui disparaît dès qu'on tape. Indiquez les tarifs à côté des champs de billets (« Plein tarif · 18 € »).
:::

## 2. Installer les extensions

Installez et activez deux extensions gratuites (**Extensions > Ajouter une extension**) :

- **Fluent Forms** : pour créer le formulaire ;
- **WP Mail SMTP** : pour que les e-mails partent de façon fiable (voir l'étape 5).

## 3. Mise en pratique

### Étape 1 : créer le formulaire

1. Dans le menu **Fluent Forms**, créez un nouveau formulaire, à partir d'un **formulaire vierge** (*Blank Form*).
2. Nommez-le, par exemple *Billetterie – nom du monument*.
3. Glissez les champs de votre liste depuis le panneau de droite. Pour chaque champ, réglez le **libellé**, et cochez **Obligatoire** (*Required*) quand il le faut.
4. Pour les champs de nombre, fixez une **valeur minimale** de 0.
5. Renommez le bouton d'envoi : *Envoyer ma demande de réservation* plutôt que *Submit*.
6. Enregistrez le formulaire.

### Étape 2 : le message de confirmation à l'écran

Dans les réglages du formulaire (**Settings & Integrations**), rubrique **Confirmation**, choisissez d'afficher un **message** sur la même page, par exemple :

> Merci ! Votre demande de réservation est bien enregistrée. Vous allez recevoir un e-mail récapitulatif. Pensez à vérifier vos courriers indésirables.

### Étape 3 : les deux e-mails

Toujours dans les réglages du formulaire, rubrique **Email Notifications** :

1. **La notification au site** (*Admin Notification*) existe déjà. Vérifiez qu'elle est active, et donnez-lui un objet clair : *Nouvelle pré-réservation : {date de la visite}*.
2. **L'e-mail au visiteur** : ajoutez une nouvelle notification.
   - **Destinataire** (*Send To*) : choisissez **un champ du formulaire** (*Select a Field*), puis le champ **Adresse e-mail**.
   - **Objet** : *Votre pré-réservation pour [nom du monument]*.
   - **Message** : un récapitulatif de la demande. Insérez les réponses du visiteur avec les **codes courts** du bouton `{ }` (date, créneau, nombre de billets, nom).

Un e-mail de pré-réservation contient au minimum :

- un remerciement, et le nom du monument ;
- le **récapitulatif** : date, créneau, nombre de billets par tarif ;
- la **suite** : « Cette demande n'est pas un billet. Vous recevrez une confirmation sous 48 h. » ;
- les coordonnées du monument ;
- la mention : *« Site réalisé dans le cadre d'un projet pédagogique. Aucune réservation réelle n'est effectuée. »*

### Étape 4 : intégrer le formulaire dans la page

1. Ajoutez à la page monument une **ligne « Billetterie »** (section + conteneur), avec un titre et une courte introduction.
2. Donnez à cette section l'**ID** `billetterie`, dans son onglet **Général**.
3. Placez-y le formulaire avec le widget **Fluent Forms**, ou avec un widget **Code court** (*Shortcode*) contenant le code court du formulaire, affiché dans la liste des formulaires (`[fluentform id="1"]`).
4. Réglez le style du formulaire (couleurs, polices, bouton) avec vos **couleurs globales**, pour qu'il respecte votre charte.
5. Sous le formulaire, ajoutez une **mention sur les données personnelles** (voir [Mentions légales & RGPD](/cours/boite-a-outils/contenus/mentions-legales-rgpd/#2-les-données-personnelles-rgpd)).
6. Modifiez les boutons **Réserver** de la page : leur lien devient `#billetterie`. Un clic fait maintenant défiler la page jusqu'au formulaire.

### Étape 5 : fiabiliser l'envoi avec WP Mail SMTP

Par défaut, WordPress envoie ses e-mails sans s'identifier : les messageries s'en méfient, et ils finissent souvent dans les courriers indésirables. **WP Mail SMTP** fait partir les e-mails d'une **vraie boîte mail**, qui s'identifie avec son mot de passe.

1. Dans votre espace Infomaniak, créez l'adresse e-mail **`hello@prenom-nom.fr`** sur votre nom de domaine (vos prénom et nom, en minuscules et sans accents).

   :::note[Une seule adresse, pour tous vos projets]
   L'offre Infomaniak limite le nombre d'adresses e-mail que vous pouvez créer. Ne créez donc pas une adresse par projet : `hello@prenom-nom.fr` sert pour la billetterie, puis pour le formulaire de contact de votre portfolio.
   :::
2. Dans **WP Mail SMTP > Réglages** :
   - **Adresse d'expédition** (*From Email*) : cette adresse, et cochez **Forcer l'adresse d'expédition** ;
   - **Nom d'expéditeur** (*From Name*) : le nom du monument ;
   - **Service d'envoi** (*Mailer*) : **Autre SMTP** (*Other SMTP*) ;
   - **Serveur SMTP** : `mail.infomaniak.com`, **chiffrement** SSL, **port** 465 ;
   - **Authentification** activée, avec l'adresse e-mail et son mot de passe.
3. Enregistrez, puis envoyez un **e-mail de test** depuis l'onglet **Outils** (*Tools*) de WP Mail SMTP.

:::caution[L'adresse d'expédition doit être sur votre domaine]
Un e-mail envoyé « de la part de » une adresse Gmail ou Outlook par votre site sera presque toujours classé en courrier indésirable. Utilisez une adresse sur **votre** nom de domaine, et la même dans Fluent Forms (champ **From Email** des notifications).
:::

### Étape 6 : tester sur Mail Tester

[Mail Tester](https://www.mail-tester.com/) analyse un e-mail et lui donne une note sur 10 : plus elle est haute, plus l'e-mail a de chances d'arriver dans la boîte de réception.

1. Ouvrez [mail-tester.com](https://www.mail-tester.com/) : le site affiche une **adresse e-mail temporaire**. Copiez-la.
2. Sur votre page monument, remplissez le formulaire de billetterie en indiquant **cette adresse** dans le champ e-mail, puis envoyez.
3. Revenez sur Mail Tester et cliquez sur le bouton qui affiche le score.
4. Faites une **capture d'écran** du score.

Si le score est bas, Mail Tester détaille les problèmes. Les plus fréquents :

| Problème | Solution |
|---|---|
| L'adresse d'expédition n'est pas sur votre domaine | Utilisez votre adresse sur votre domaine, dans WP Mail SMTP et dans Fluent Forms |
| L'e-mail n'est pas authentifié (SPF, DKIM) | Vérifiez que WP Mail SMTP envoie bien par le serveur SMTP d'Infomaniak |
| Le message est trop court ou ne contient que des liens | Rédigez un vrai message, avec le récapitulatif et du texte |

Corrigez ce qui dépend de vous, puis refaites un test : Mail Tester donne une nouvelle adresse à chaque fois.

:::tip[Pas de score minimum]
Une partie de la note dépend de réglages du serveur et du nom de domaine auxquels vous n'avez pas accès. On ne vous demande donc pas d'atteindre un score : on regarde que l'envoi passe bien par votre adresse et le serveur d'Infomaniak, et que vous avez corrigé ce qui était à votre portée.
:::

## Ce qui sera évalué

| Critère | Ce qui est regardé |
|---|---|
| **Le formulaire** | Les champs sont adaptés à une réservation, les libellés clairs, les champs obligatoires bien choisis |
| **Les e-mails** | Le visiteur reçoit un récapitulatif complet, le site reçoit une notification |
| **L'intégration** | Le formulaire respecte la charte, les boutons Réserver y mènent, la mention sur les données personnelles est présente |
| **La délivrabilité** | Le test Mail Tester est fait, l'envoi passe par votre adresse et le serveur d'Infomaniak (pas de score minimum) |

## Objectifs à la fin de la séance

- [ ] Le formulaire de billetterie est créé, avec des champs adaptés et des libellés clairs.
- [ ] Le visiteur reçoit un e-mail de pré-réservation avec le récapitulatif, et le site une notification.
- [ ] Le formulaire est intégré à la page, dans une ligne « Billetterie », et les boutons Réserver y mènent.
- [ ] WP Mail SMTP est configuré, et l'e-mail de test est bien arrivé.
- [ ] Le test Mail Tester est fait, et la capture du score est rendue.

:::note[Livrable]
- Le **formulaire de billetterie**, intégré à la page monument.
- La **capture d'écran du score Mail Tester**, à rendre **avant la fin de la séance** (les modalités de rendu vous seront précisées en séance).
:::
