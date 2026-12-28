# Revue d'accessibilité — Jalon 31, étape 1

**Date** : 2026-12-28 · **Norme visée** : WCAG 2.2 niveau AA · **Données** : fictives uniquement.

## 1. Méthode

Le parcours de toutes les pages des budgets de poids (`tests/commun/pages-plateforme.ts`) ouvre les **41 pages** de la plateforme sur un téléphone simulé, avec les données fictives de chaque public : visiteur, élève, parent, enseignant, référent, administration.

Sur chacune, une nouvelle vérification (`tests/commun/accessibilite.ts`) fait :

1. **l'audit automatique** axe-core, normes WCAG A et AA (2.0, 2.1, 2.2) et bonnes pratiques, en mode clair ;
2. **les contrastes en mode sombre**, que l'audit du Jalon 7 ne regardait pas ;
3. **la structure** : titre d'onglet, langue, un seul titre principal, une seule zone principale ;
4. **le clavier** : Tab jusqu'à revenir au début, avec sur chaque arrêt un élément visible et un repère de focus d'au moins 2 px, sans aucun piège ;
5. **l'écran de 320 px** : c'est la largeur d'un téléphone dont le texte est agrandi à 200 %. Rien ne doit déborder à l'horizontale.

S'y ajoute une **relecture du code** de ce qu'une machine vérifie mal : annonces au lecteur d'écran, vidéo, bandeau hors ligne, formulaires.

## 2. Ce qui est déjà conforme

| Point                              | Constat                                                                                                                                                             |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Audit automatique, mode clair      | **0 violation** sur les 41 pages.                                                                                                                                   |
| Contrastes, mode sombre            | **0 violation** sur les 41 pages.                                                                                                                                   |
| Écran de 320 px (texte à 200 %)    | **Aucun débordement** sur les 41 pages.                                                                                                                             |
| Clavier                            | Repère de focus de 3 px sur tous les éléments (ADR 0054), aucun élément caché atteint, aucun piège.                                                                 |
| Titre principal et zone principale | Un seul `<h1>` et un seul `<main>` sur chaque page.                                                                                                                 |
| Langue                             | `lang="fr"` : l'interface est en français dans tous les pays (ADR 0012).                                                                                            |
| Annonces au lecteur d'écran        | Erreurs en `role="alert"`, confirmations en `role="status"`, dans 54 fichiers. Bandeau hors ligne en `role="status"`.                                               |
| Taille des zones à toucher         | Boutons et champs d'au moins 44 px de haut (2,75 rem).                                                                                                              |
| Animations                         | Coupées si le téléphone demande moins de mouvement (`prefers-reduced-motion`).                                                                                      |
| Vidéo                              | Sous-titres français activés par défaut ; leçon écrite sur la même page, qui sert d'alternative textuelle ; contrôles natifs du navigateur, utilisables au clavier. |

## 3. Écarts trouvés

| #   | Écart                                                                                                                                                                                                                                                                                                                  | Critère WCAG                         | Gravité | Pages           |
| --- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------ | ------- | --------------- |
| E1  | **Toutes les pages ont le même titre d'onglet**, « Plateforme d'enseignement ». Un élève qui utilise un lecteur d'écran, ou qui a plusieurs onglets ouverts, ne sait pas sur quelle page il est.                                                                                                                       | 2.4.2 Titre de page (A)              | Moyenne | 47 sur 48       |
| E2  | **Les erreurs de connexion ne sont pas reliées au champ.** Le message est bien annoncé (`role="alert"`), mais le champ n'est pas marqué invalide. En revenant sur le champ, le lecteur d'écran ne dit ni qu'il est en erreur, ni pourquoi.                                                                             | 3.3.1 Identification des erreurs (A) | Faible  | connexion, code |
| E3  | **Texte collé dans le lecteur vidéo** : « Durée : 8 min· la vidéo… », sans espace avant le point médian. Le lecteur d'écran lit un mot déformé.                                                                                                                                                                        | Lisibilité                           | Faible  | leçon           |
| E4  | **La vérification ne couvrait pas toutes les pages** : l'audit tournait dans 14 fichiers de test, chacun sur ses propres pages. Le clavier, l'écran étroit et la taille des zones à toucher n'étaient testés que sur quelques pages, et le mode sombre nulle part. Une nouvelle page pouvait échapper à tout contrôle. | Prévention                           | Moyenne | —               |

Faux écart écarté : sur les pages « Semaine du pilote » et « Rapport de fin », le focus semblait bloqué sur les champs de date. En réalité, Tab parcourt le jour, le mois puis l'année du même champ. La vérification en tient compte maintenant.

## 4. Ce qui reste hors d'atteinte d'un test

- **Une vraie revue avec un lecteur d'écran** (TalkBack sur Android, le plus répandu sur les téléphones du pilote) par une personne qui l'utilise tous les jours. Aucun test automatique ne la remplace ; elle est à organiser pendant le pilote.
- **Les vraies vidéos** : sous-titres exacts, rythme de la voix, description de ce qui est montré à l'écran. Rien de cela n'existe tant qu'aucun fournisseur vidéo n'est choisi. Le référent les relira avant publication.
- **La clarté des textes** pour des élèves de 11 à 18 ans : à vérifier avec le premier référent et le questionnaire du pilote.

## 5. Suite (étape 2)

- E1 : un titre d'onglet par page, au format « Titre de la page · Plateforme d'enseignement ». Un test de garde empêche une nouvelle page sans titre.
- E2 : champ marqué invalide et relié à son message d'erreur.
- E3 : espace ajoutée.
- E4 : la vérification complète tourne sur toutes les pages à chaque contrôle, et une page non vérifiée fait échouer.
