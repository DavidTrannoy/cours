---
title: "Séance 4 · Formulaire de billetterie"
cours: "2A · S4 COMOR"
page: /cours/2a-comor/seance-4/
duree: 15
---

# Formulaire de billetterie

Séance 4 · Permettre de réserver

<aside class="notes">

La page monument donne envie de visiter : aujourd'hui, on permet de réserver. Le formulaire est noté à la fin de la séance, avec la capture du score Mail Tester.

</aside>

---

## Le principe

1. Le visiteur **remplit** le formulaire de billetterie
2. Il reçoit un **e-mail de pré-réservation** qui récapitule sa demande
3. Le site reçoit une **notification**

<div class="encadre">

Presque tous les sites d'organisations ont un formulaire. Un e-mail qui arrive dans les **courriers indésirables** est un e-mail perdu.

</div>

<aside class="notes">

C'est pour cela que la séance se termine par un test de délivrabilité.

</aside>

---

## 1. Concevoir le formulaire

Le **moins d'informations possible**, mais toutes celles qui sont nécessaires.

<div class="colonnes">
<div>

**Obligatoires**

- Date de la visite
- Créneau
- Billets plein tarif
- Nom et prénom
- Adresse e-mail

</div>
<div>

**Facultatifs**

- Billets tarif réduit, enfant
- Téléphone
- Besoins particuliers : accessibilité, poussette…

</div>
</div>

<aside class="notes">

À adapter au monument : une visite guidée a des horaires précis, un site en plein air peut proposer un billet journée. Chaque champ a un libellé visible au-dessus, pas seulement un texte d'exemple. Indiquer les tarifs à côté des champs de billets.

</aside>

---

## 2. Deux extensions

<div class="colonnes">
<div class="encadre">

**Fluent Forms**

Pour créer le formulaire et ses e-mails.

</div>
<div class="encadre">

**WP Mail SMTP**

Pour que les e-mails partent de façon **fiable**.

</div>
</div>

<aside class="notes">

Extensions > Ajouter une extension, comme d'habitude.

</aside>

---

## Aujourd'hui : six étapes

1. **Créer** le formulaire dans Fluent Forms
2. Le **message de confirmation** à l'écran
3. Les **deux e-mails** : au visiteur, au site
4. **Intégrer** le formulaire dans la page
5. **Fiabiliser** l'envoi avec WP Mail SMTP
6. **Tester** sur Mail Tester

<aside class="notes">

Toutes les manipulations, avec les noms des réglages en anglais de Fluent Forms, sont sur la page de la séance.

</aside>

---

## L'e-mail au visiteur

Destinataire : le **champ e-mail** du formulaire. Il contient au minimum :

- un remerciement et le **nom du monument**
- le **récapitulatif** : date, créneau, billets par tarif
- la **suite** : « Cette demande n'est pas un billet. Vous recevrez une confirmation sous 48 h. »
- les **coordonnées** du monument
- la **mention pédagogique**

<aside class="notes">

Les réponses du visiteur s'insèrent avec les codes courts du bouton accolades. La mention : « Site réalisé dans le cadre d'un projet pédagogique. Aucune réservation réelle n'est effectuée. » La notification au site existe déjà : lui donner un objet clair.

</aside>

---

## 4. Intégrer le formulaire

- Une ligne **« Billetterie »**, avec l'**ID** `billetterie`
- Le formulaire, aux **couleurs globales** de la charte
- Dessous, la **mention sur les données personnelles**
- Les boutons **Réserver** mènent à `#billetterie`

<aside class="notes">

L'ID se règle dans l'onglet Général de la section. Un clic sur Réserver fait alors défiler la page jusqu'au formulaire. Pour la mention RGPD, renvoyer vers la fiche Mentions légales & RGPD.

</aside>

---

## 5. Fiabiliser l'envoi

Par défaut, WordPress envoie sans s'identifier : les messageries **s'en méfient**.

1. Créez **hello@prenom-nom.fr** chez Infomaniak
2. WP Mail SMTP : **Autre SMTP**, `mail.infomaniak.com`, SSL, port 465
3. Envoyez un **e-mail de test**

<div class="encadre alerte">

**Une seule adresse** pour tous vos projets : elle resservira pour le portfolio.

</div>

<aside class="notes">

L'offre Infomaniak limite le nombre d'adresses. L'adresse d'expédition doit être sur leur propre domaine, jamais Gmail ou Outlook, et la même dans Fluent Forms. Forcer l'adresse d'expédition, nom d'expéditeur : le monument.

</aside>

---

## 6. Tester sur Mail Tester

1. Ouvrez **mail-tester.com** et copiez l'adresse temporaire
2. Remplissez **votre** formulaire avec cette adresse
3. Affichez le **score**, faites une **capture**
4. Corrigez ce qui dépend de vous, et recommencez

<div class="encadre">

**Pas de score minimum** : une partie de la note dépend de réglages auxquels vous n'avez pas accès.

</div>

<aside class="notes">

Problèmes fréquents : adresse d'expédition hors du domaine, envoi qui ne passe pas par le SMTP d'Infomaniak, message trop court. Mail Tester donne une nouvelle adresse à chaque test.

</aside>

---

## Ce qui sera évalué

| Critère | Ce qui est regardé |
|---|---|
| **Le formulaire** | Champs adaptés, libellés clairs, obligatoires bien choisis |
| **Les e-mails** | Récapitulatif complet au visiteur, notification au site |
| **L'intégration** | Charte respectée, boutons Réserver, mention données personnelles |
| **La délivrabilité** | Test fait, envoi par votre adresse et Infomaniak |

<aside class="notes">

Rappeler qu'il n'y a pas de score minimum : on regarde la configuration.

</aside>

---

## À vous !

À la fin de la séance :

- le formulaire est **intégré** à la page, les boutons y mènent
- le visiteur reçoit son **récapitulatif**, le site sa notification
- WP Mail SMTP est **configuré**

<div class="encadre alerte">

**Livrable** : le formulaire, et la **capture du score Mail Tester**, avant la fin de la séance.

</div>

<aside class="notes">

Préciser les modalités de rendu de la capture. Rappeler que le brief du portfolio est à déposer avant la séance 5.

</aside>
