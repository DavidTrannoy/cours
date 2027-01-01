---
title: "Séance 9 · Le formulaire de contact"
cours: "1A · S2 PUB"
page: /cours/1a-s2/seance-9/
duree: 15
---

# Le formulaire de contact

Séance 9 · Une page contact qui fonctionne vraiment

<aside class="notes">

Sur beaucoup de vieux sites, le contact est une adresse à recopier, ou un formulaire qui n'envoie plus rien. Aujourd'hui, un formulaire qui envoie de vrais e-mails. Il faut l'accès au compte Infomaniak de la personne A.

</aside>

---

## Quand on clique sur « Envoyer »

1. Le visiteur remplit le **formulaire**
2. **Fluent Forms** l'enregistre et affiche une confirmation
3. **WP Mail SMTP** fait partir les e-mails d'une **vraie boîte mail**
4. **Deux e-mails** : une notification pour la structure, un accusé de réception pour le visiteur

<aside class="notes">

Par défaut, WordPress envoie sans s'identifier : les messageries s'en méfient, et les e-mails finissent en indésirables ou n'arrivent pas.

</aside>

---

## Un formulaire court

Chaque champ en plus **décourage** des visiteurs.

| Champ | Type |
|---|---|
| Nom | Texte |
| Adresse mail | E-mail |
| Votre demande | Liste déroulante |
| Message | Zone de texte |

<aside class="notes">

Tous obligatoires. La liste est à adapter : pour un club de canoë, Inscription, Sortie de groupe, Location, Autre question. Ne pas demander de téléphone « au cas où ».

</aside>

---

## En même temps

<div class="colonnes">
<div class="encadre">

**Personne A : l'envoi**

- Créer **hello@prenom-nom.fr** chez Infomaniak
- **WP Mail SMTP** : `mail.infomaniak.com`, SSL, port 465
- Un **e-mail de test** : on n'avance pas tant qu'il n'est pas arrivé

</div>
<div class="encadre">

**Personne B : le formulaire**

- **Fluent Forms**, formulaire vierge *Contact*
- Les champs, **libellés** et **obligatoires**
- Le bouton : *Envoyer ma demande*

</div>
</div>

<aside class="notes">

Une seule adresse hello pour tous les projets, l'offre limite le nombre. Le mot de passe demandé est celui de la boîte mail, pas du compte Infomaniak. Forcer l'adresse d'expédition, nom d'expéditeur : la structure fictive.

</aside>

---

## Les messages

- **À l'écran** : « Merci, votre message est bien envoyé ! Nous vous répondons sous deux jours. »
- **À la structure** : vos deux adresses, **Répondre à** = l'adresse du visiteur
- **Au visiteur** : un merci, le délai, une copie du message, la mention fictive

L'**expéditeur** est toujours **hello@prenom-nom.fr**.

<aside class="notes">

Mention de l'accusé de réception : « Projet étudiant fictif, BUT Info-Com : aucune demande ne sera traitée. » Les réponses s'insèrent avec le bouton accolades. Vérifier que les deux notifications sont activées. L'adresse du visiteur en expéditeur ferait passer l'e-mail pour un faux.

</aside>

---

## La page contact

- Le **bandeau de titre** des pages internes
- **Deux colonnes** : le formulaire, les infos pratiques
- Le formulaire aux **couleurs de la charte**
- La **mention** sur les données personnelles, dessous

<div class="encadre alerte">

**Coordonnées inventées** : un téléphone en **03 53 01** ou **06 39 98**, réservés à la fiction.

</div>

<aside class="notes">

Ni les coordonnées de la vraie structure, ni les leurs. Le formulaire se place avec le widget Fluent Forms ou un code court. Mention RGPD : le modèle de la fiche Mentions légales & RGPD.

</aside>

---

## Tester depuis la page publiée

1. Envoyer **sans rien remplir** : refusé
2. Un **vrai message** : la confirmation s'affiche
3. Les **deux e-mails** arrivent
4. Répondre à la notification : vers le **visiteur**
5. Un envoi vers **Mail Tester**, sans score minimum

<aside class="notes">

Jamais depuis Elementor. Si l'e-mail n'arrive pas : indésirables, puis Fluent Forms > Entrées (le message y est ou pas), puis l'e-mail de test de WP Mail SMTP. Le tableau de dépannage est sur la page.

</aside>

---

## À vous !

À la fin de la séance :

- l'e-mail de test de WP Mail SMTP est **arrivé**
- le formulaire est dans la page, aux couleurs de la charte
- un envoi réel déclenche **les deux e-mails**
- la **mention** est sous le formulaire

<div class="encadre alerte">

**Livrable** : la page contact, avec un formulaire qui fonctionne, **à la fin de la séance**.

</div>

<aside class="notes">

Un formulaire non testé est un formulaire qui ne marche pas.

</aside>
