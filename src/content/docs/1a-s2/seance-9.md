---
title: "Séance 9 · Le formulaire de contact"
description: "Construire la page contact avec un formulaire qui envoie réellement des e-mails, grâce à Fluent Forms et WP Mail SMTP."
objectifs:
- Concevoir un formulaire court, adapté à la structure
- Créer le formulaire et l'intégrer dans la page contact
- Faire partir les e-mails d'une vraie boîte mail
- Tester l'envoi de bout en bout
duree: 1 h 30
prerequis:
- "Les pages internes terminées ([Séance 8](/cours/1a-s2/seance-8/))"
- "L'accès au compte Infomaniak de la personne A"
- "[Mentions légales & RGPD](/cours/boite-a-outils/contenus/mentions-legales-rgpd/)"
livrable: "La page contact, avec un formulaire qui fonctionne, en fin de séance"
sidebar:
  label: "Séance 9 · Le formulaire"
  order: 9
---

Sur beaucoup de vieux sites, le contact se résume à une adresse mail à recopier, ou à un formulaire qui n'envoie plus rien. Aujourd'hui, vous construisez une page contact **qui fonctionne vraiment**.

## 1. Ce qui se passe quand on clique sur « Envoyer »

1. Le visiteur remplit le **formulaire** et clique sur le bouton.
2. **Fluent Forms** enregistre le message sur le site, et affiche une confirmation.
3. **WP Mail SMTP** transmet les e-mails à une vraie boîte mail, qui les **envoie**.
4. **Deux e-mails** arrivent : une **notification** pour la structure, et un **accusé de réception** pour le visiteur.

:::note[Pourquoi une extension pour l'envoi ?]
Par défaut, WordPress envoie ses e-mails sans s'identifier. Les messageries s'en méfient : ils finissent dans les courriers indésirables, ou n'arrivent jamais. Avec **WP Mail SMTP**, ils partent d'une vraie boîte mail, qui s'identifie avec son mot de passe.
:::

## 2. Concevoir le formulaire

Chaque champ en plus décourage des visiteurs : ne demandez que **le nécessaire**.

| Champ | Type | Obligatoire |
|---|---|---|
| Nom | Texte | Oui |
| Adresse mail | E-mail | Oui |
| Votre demande | Liste déroulante | Oui |
| Message | Zone de texte | Oui |

La **liste déroulante** est à adapter à vos visiteurs : pour un club de canoë, *Inscription*, *Sortie de groupe*, *Location*, *Autre question*.

## 3. Mise en pratique

Les deux premières étapes se font **en même temps**, chacun de son côté. Ensuite, travaillez ensemble.

### Étape 1 · Personne A : préparer l'envoi des e-mails

**La boîte mail.** Dans votre espace Infomaniak, créez l'adresse `hello@prenom-nom.fr` si elle n'existe pas déjà. Votre offre limite le nombre d'adresses : n'en créez pas une pour chaque projet.

**L'extension.** Dans WordPress, installez et activez **WP Mail SMTP**. Puis, dans **WP Mail SMTP > Réglages** :

| Réglage | Valeur |
|---|---|
| **Adresse d'expédition** (*From Email*) | `hello@prenom-nom.fr`, et cochez **Forcer l'adresse d'expédition** |
| **Nom d'expéditeur** (*From Name*) | Le nom de votre structure fictive |
| **Service d'envoi** (*Mailer*) | **Autre SMTP** (*Other SMTP*) |
| **Serveur SMTP** | `mail.infomaniak.com` |
| **Chiffrement** | SSL |
| **Port** | 465 |
| **Authentification** | Activée, avec l'adresse mail complète et **son** mot de passe |

Enregistrez, puis ouvrez **WP Mail SMTP > Outils** et envoyez un **e-mail de test** à votre adresse personnelle. **N'allez pas plus loin tant qu'il n'est pas arrivé** : regardez aussi dans les courriers indésirables.

:::caution[Le mot de passe de la boîte mail]
C'est celui de `hello@prenom-nom.fr`, pas celui de votre compte Infomaniak.
:::

### Étape 2 · Personne B : créer le formulaire

1. Installez et activez l'extension **Fluent Forms**.
2. Dans le menu **Fluent Forms**, créez un formulaire à partir d'un **formulaire vierge** (*Blank Form*), et nommez-le *Contact*.
3. Ajoutez vos champs. Pour chacun, réglez le **libellé** et cochez **Obligatoire** (*Required*).
4. Remplacez le texte du bouton : *Envoyer ma demande* plutôt que *Submit*.
5. **Enregistrez** le formulaire.

### Étape 3 : les messages

Dans les réglages du formulaire (**Settings & Integrations**).

**La confirmation à l'écran** (rubrique *Confirmation*). Le visiteur doit savoir que son message est parti, et quand il aura une réponse :

> Merci, votre message est bien envoyé ! Nous vous répondons sous deux jours.

**Les deux e-mails** (rubrique *Email Notifications*) :

| | Notification à la structure | Accusé de réception |
|---|---|---|
| **Comment** | Elle existe déjà (*Admin Notification*) : modifiez-la | Ajoutez une nouvelle notification |
| **Destinataire** (*Send To*) | Vos deux adresses, séparées par une virgule | **Select a Field**, puis le champ **Adresse mail** |
| **Expéditeur** (*From Email*) | `hello@prenom-nom.fr` | `hello@prenom-nom.fr` |
| **Répondre à** (*Reply To*) | Le champ **Adresse mail** du visiteur | Rien |
| **Objet** | *Nouveau message : [la demande]* | *Nous avons bien reçu votre message* |
| **Contenu** | Toutes les réponses | Un merci, le délai de réponse, une copie du message, et la mention ci-dessous |

Pour insérer les réponses du visiteur dans un e-mail, utilisez les **codes courts** du bouton `{ }`. Terminez l'accusé de réception par : *« Projet étudiant fictif, BUT Info-Com : aucune demande ne sera traitée. »*

Vérifiez que les deux notifications sont **activées**.

### Étape 4 : la page contact

1. Reprenez le **bandeau de titre** de vos pages internes.
2. Dessous, une ligne à **deux colonnes** : le formulaire d'un côté, les informations pratiques de l'autre (adresse, téléphone, horaires).
3. Placez le formulaire avec le widget **Fluent Forms**, ou un widget **Code court** (*Shortcode*) contenant `[fluentform id="1"]`. Le bon numéro est affiché dans la liste des formulaires.
4. Réglez l'apparence du formulaire avec **les couleurs de votre charte**.
5. **Sous le formulaire**, ajoutez la mention sur les données personnelles (voir [le modèle](/cours/boite-a-outils/contenus/mentions-legales-rgpd/#la-mention-sous-le-formulaire)).

:::danger[Des coordonnées inventées]
N'affichez ni les coordonnées de la vraie structure, ni vos adresses ou téléphones personnels. Pour le téléphone, prenez un numéro commençant par **03 53 01** ou **06 39 98** : ils sont réservés à la fiction et ne sonnent chez personne.
:::

### Étape 5 : tester

Testez depuis la **page publiée**, jamais depuis Elementor. Utilisez une adresse mail personnelle.

1. Envoyez le formulaire **sans rien remplir** : il doit refuser.
2. Envoyez un **vrai message** : la confirmation s'affiche.
3. Vérifiez que **les deux e-mails** arrivent, avec le bon contenu.
4. Répondez à la notification : la réponse doit partir vers **l'adresse du visiteur**.
5. Copiez l'adresse affichée par [Mail Tester](https://www.mail-tester.com/), envoyez-lui un message avec votre formulaire, puis regardez sa note. Aucun score minimum n'est demandé.

## 4. Si l'e-mail n'arrive pas

Cherchez dans cet ordre :

| Où regarder | Ce que cela signifie |
|---|---|
| **Les courriers indésirables** | L'envoi fonctionne. Vérifiez que l'expéditeur est bien `hello@prenom-nom.fr`. |
| **Fluent Forms > Entrées** : le message n'y est pas | Le formulaire n'a pas été envoyé : un champ bloque, ou ce n'est pas le bon formulaire. |
| **Fluent Forms > Entrées** : le message y est | Le problème vient de l'e-mail : la notification est-elle activée ? Le destinataire est-il le bon ? |
| **L'e-mail de test** de WP Mail SMTP échoue | Mot de passe, port ou chiffrement incorrect : reprenez l'étape 1. |

## À retenir

:::note[L'essentiel]
- Un bon formulaire est **court**, et confirme que le message est parti.
- **Fluent Forms** gère le formulaire, **WP Mail SMTP** gère l'envoi.
- L'expéditeur est **une adresse du site**. L'adresse du visiteur va dans **Répondre à**.
- Un formulaire non testé est un formulaire qui **ne marche pas**.
:::

:::caution[Les pièges]
- Mettre l'adresse du visiteur comme expéditeur : l'e-mail sera pris pour un faux.
- Tester seulement l'affichage, sans vérifier les e-mails reçus.
- Demander un numéro de téléphone « au cas où ».
:::

## Objectifs à la fin de la séance

- [ ] L'e-mail de test de WP Mail SMTP est arrivé.
- [ ] Le formulaire est dans la page contact, aux couleurs de la charte.
- [ ] Un envoi réel déclenche les deux e-mails.
- [ ] La mention sur les données personnelles est sous le formulaire.

:::note[Livrable]
La **page contact** publiée, avec un formulaire qui fonctionne, **à la fin de la séance**.
:::
