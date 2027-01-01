---
title: "Séance 5 · Créer le site"
cours: "1A · S2 PUB"
page: /cours/1a-s2/seance-5/
duree: 15
---

# Créer le site

Séance 5 · La réalisation commence

<aside class="notes">

Le dossier est rendu. Aujourd'hui, tout ce qui est commun aux pages : installation, travail à deux, pages, charte, en-tête et pied de page. L'accueil vient à la séance suivante.

</aside>

---

## Un site, deux comptes

Le binôme construit **un seul site**, chez la **personne A**.

| | Personne A | Personne B |
|---|---|---|
| **Installe le site** | Oui | Non |
| **Se connecte à** | refonte.prenom-nom.fr**/wp-admin** | La **même adresse** |
| **Avec** | Son compte | **Son propre compte** |

<aside class="notes">

Un site WordPress n'est pas un fichier qu'on s'envoie : il est sur un serveur, et on le modifie en ligne. B n'a rien à installer. Ce que l'un publie, l'autre le voit en rechargeant.

</aside>

---

## Pourquoi deux comptes ?

- **Vous protégez votre travail** : WordPress prévient si l'autre est déjà sur la page
- **On sait qui a fait quoi** : chaque version garde son auteur
- **Chacun garde son mot de passe**, surtout celui d'**Infomaniak**

**Comptes > Ajouter** : rôle **Administrateur**, et B saisit lui-même son mot de passe.

<aside class="notes">

Identifiant du type prenom-nom, non modifiable. Adresse mail de B. Ne pas attendre le mail d'invitation. B vérifie aussitôt sa connexion depuis son ordinateur.

</aside>

---

## Deux personnes, deux pages

<div class="colonnes">
<div class="encadre">

**En même temps : oui**

- A sur l'accueil, B sur une page interne
- A sur l'en-tête, B sur le pied de page
- A dans Elementor, B dans la Médiathèque

</div>
<div class="encadre alerte">

**En même temps : non**

- La **même page**, même sur deux lignes différentes
- Les **variables** et les **classes**

</div>
</div>

<aside class="notes">

Sur une même page, le dernier qui enregistre écrase l'autre. Une seule personne responsable de la charte. Si Elementor propose de prendre le contrôle : refuser et demander. Passer la main : publier, quitter l'éditeur, prévenir ; l'autre recharge avant de toucher à quoi que ce soit. En cas d'accident : Historique, Révisions.

</aside>

---

## 1. Installer le site

Sur un **nouveau sous-domaine** de A :

- Thème **Hello Elementor**, extensions **Elementor** et **UAE**
- Supprimer l'article et la page d'exemple
- **Titre du site** : le nom de la structure **fictive**
- **Permaliens** : Titre de la publication
- **Non indexé** : c'est une règle du jeu
- Le **compte de B**

<aside class="notes">

Renvoyer vers la fiche Installation de WordPress.

</aside>

---

## 2. Les pages et le menu

1. **Pages > Ajouter** : accueil, deux pages internes, contact, mentions légales
2. **Réglages > Lecture** : une page statique, votre *Accueil*
3. **Apparence > Menus** : les quatre pages

Les **mentions légales** vont dans le pied de page.

<aside class="notes">

Les pages restent vides pour l'instant.

</aside>

---

## 3. Poser la charte

**Avant** de construire :

- **Variables** : vos quatre couleurs et vos polices, codes exacts du dossier
- **Classes** : `section`, `conteneur`, `titre-section`, `texte`, `bouton-principal` avec son **Hover**

<div class="encadre alerte">

**Publiez la page** où vous avez créé les classes : sans cela, elles sont perdues.

</div>

<aside class="notes">

Créer les classes sur la page Accueil avec quelques éléments d'essai, qu'on supprimera ensuite. Renvoyer vers la fiche Variables & classes.

</aside>

---

## 4. En-tête et pied de page

Avec **UAE**, sur **tout le site** :

| Zone | Ce qu'on y trouve |
|---|---|
| **En-tête** | Le nouveau logo ou le nom, avec un lien vers l'accueil, et le menu |
| **Pied de page** | Le nom, le lien vers les mentions légales, **« Projet étudiant fictif, BUT Info-Com »** |

<aside class="notes">

Renvoyer vers la fiche En-tête, pied de page & menus.

</aside>

---

## Qui fait quoi

| | Personne A | Personne B |
|---|---|---|
| **1** | Installe le site, crée le compte de B | Rassemble charte, logo, wireframe |
| **2** | Variables et classes, **puis publie** | Les pages et le menu |
| **3** | L'en-tête | Le pied de page |

<aside class="notes">

Attendre que les variables et les classes soient publiées avant l'en-tête et le pied de page, et recharger l'éditeur pour les voir.

</aside>

---

## À vous !

À la fin de la séance :

- le site est installé et **non indexé**
- chacun se connecte avec **son propre compte**
- les cinq pages et le menu existent
- l'**en-tête** et le **pied de page** s'affichent partout

<div class="encadre alerte">

**Livrable** : l'adresse du site dans le **tableur de suivi**, avant la fin de la séance.

</div>

<aside class="notes">

Vérifier en priorité le second compte et la case de non-indexation.

</aside>
