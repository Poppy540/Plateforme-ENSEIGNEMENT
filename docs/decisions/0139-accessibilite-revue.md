# 0139 — Accessibilité revue : titres d'onglet, erreurs reliées, vérification de toutes les pages

- **Date** : 2026-12-28 · **Statut** : appliqué (Jalon 31, étape 2) · Complète l'ADR 0054.

## Contexte

La revue de l'étape 1 (`docs/accessibilite/revue-jalon-31.md`) a ouvert les 41 pages. Aucune violation de l'audit automatique, aucun contraste insuffisant en mode sombre, aucun débordement à 320 px, aucun piège au clavier. Elle a relevé quatre écarts :

- E1 : le même titre d'onglet sur toutes les pages ;
- E2 : des erreurs de connexion non reliées au champ ;
- E3 : un texte collé dans le lecteur vidéo ;
- E4 : une vérification qui ne couvrait pas toutes les pages.

## Décision

1. **Un titre d'onglet par page** (WCAG 2.4.2) au format « Titre de la page · Plateforme d'enseignement », par le modèle de titre de la racine (`title.template`). L'accueil garde le nom seul.
   - Les titres sont **fixes** : « Chapitre », « Rapport de progression », « Fiche candidat ». Ils ne portent jamais de prénom, de nom de candidat ni d'autre valeur lue en base. L'historique d'un téléphone partagé en famille les garderait, et une requête de plus ralentirait chaque page.
   - Un test unitaire de garde (`src/lib/titres-pages.test.ts`) fait échouer toute page sans titre fixe, ou dont le titre double celui d'une autre.
2. **Erreurs reliées au champ** (WCAG 3.3.1) sur les deux pages de connexion, les seules à un champ dont l'erreur s'affichait sans lien. En cas d'erreur, le champ est marqué invalide (`aria-invalid`) et décrit par le message (`aria-describedby`).
3. **Lecteur vidéo** : espace manquante rétablie avant le point médian.
4. **Vérification complète de toutes les pages à chaque contrôle** (`tests/commun/accessibilite.ts`), faite dans le même test que les budgets de poids (`tests/bout-en-bout/poids-pages.spec.ts`). Un seul parcours, parce qu'il valide le chapitre fictif et active les comptes : un second parcours ne pourrait pas refaire ces étapes. Pour chaque page :
   - l'audit WCAG 2.2 AA en mode clair ;
   - les contrastes en mode sombre ;
   - la structure : titre propre, langue, un `<h1>`, un `<main>` ;
   - le clavier : repère de focus d'au moins 2 px, aucun élément caché atteint, aucun piège ;
   - l'écran de 320 px.

   Aucun écart n'est admis. Les tests ciblés existants (ADR 0054) restent : ils couvrent des états que le parcours n'ouvre pas, comme les formulaires en erreur.

Écartés :

- un lien d'évitement (« Aller au contenu ») : aucune page n'a de menu répété avant son contenu, le titre principal est le premier élément ;
- des titres dynamiques (nom du chapitre) : voir plus haut.

## Conséquences

- Poids : quelques dizaines d'octets de plus par page (le titre). `/espace` passe de 155 à 156 Ko, par arrondi ; aucun budget touché.
- Le test des poids passe de 2,5 à 4,6 minutes environ.
- Une nouvelle page sans titre, avec un contraste insuffisant ou inutilisable au clavier fait échouer les tests.
- Restent à faire pendant le pilote : une revue avec TalkBack par une personne qui l'utilise tous les jours, et la relecture des vraies vidéos (sous-titres, description de l'écran).
