---
title: "Le web 2 · Comment fonctionne un site"
cours: "1A · S1 PUB"
page: /cours/1a/comprendre-le-web/comment-fonctionne-un-site/
duree: 15
---

# Comment fonctionne un site

Le web · Client, serveur, domaine, navigateur

<aside class="notes">

Ce qui se passe quand on tape une adresse, puis le navigateur comme outil de travail.

</aside>

---

## Client et serveur

1. Vous tapez une **adresse**
2. Votre navigateur (le **client**) envoie une demande
3. Le **serveur** renvoie les fichiers : texte, images, mise en forme
4. Le navigateur les **affiche**

<aside class="notes">

L'analogie de la bibliothèque : on demande un livre au comptoir, le bibliothécaire va le chercher en réserve. Le serveur est un ordinateur allumé en permanence.

</aside>

---

## Le nom de domaine

- Un serveur a une **adresse IP** : 203.0.113.42, impossible à retenir
- Le **nom de domaine** la remplace : univ-fcomte.fr
- Le **DNS** fait la traduction, en coulisses

Un domaine se découpe en **sous-domaines** : moodle.univ-fcomte.fr, demo.prenom-nom.fr…

<aside class="notes">

Un même serveur héberge plusieurs sites, chacun avec son domaine. Ils utiliseront les sous-domaines pour leurs différents sites.

</aside>

---

## L'hébergement

Le serveur ne vous appartient pas : vous **louez** de l'espace. C'est l'**hébergement** : Infomaniak, o2switch, OVH…

<div class="encadre alerte">

**Nom de domaine ≠ hébergement** : deux services différents, souvent vendus ensemble.

</div>

<aside class="notes">

À retenir : un site, ce sont des fichiers sur un serveur, accessibles par un nom de domaine, affichés par un navigateur qui interprète le code HTML, CSS et JavaScript.

</aside>

---

## Le navigateur, votre outil

- Testez sur **plusieurs navigateurs** : ils n'affichent pas tout pareil
- **Barre d'adresse** ≠ barre de recherche
- Le **cadenas** : une connexion chiffrée, en **HTTPS**
- La **navigation privée** : ni historique, ni cookies gardés

<aside class="notes">

Installer au moins deux navigateurs. Un site sans HTTPS affiche un avertissement, à éviter surtout avec un formulaire. Pour les curieux : F12 ouvre les outils de développement.

</aside>

---

## Les cookies

Un petit fichier que le site dépose pour **se souvenir de vous** : panier, connexion, préférences.

| Cookie | Durée |
|---|---|
| **De session** | Supprimé à la fermeture du navigateur |
| **Persistant** | Gardé plusieurs mois |
| **Tiers** | Déposé par un autre site, souvent pour la publicité |

<aside class="notes">

D'où le bandeau de consentement sur presque tous les sites, lié au RGPD. Ils le recroiseront en configurant leurs sites.

</aside>
