# Bilan du Jalon 31

**Dates** : 2026-12-28 · **Branche** : `claude/gabon-education-platform-ldrr4p` · **Données** : fictives uniquement ; rien n'est déployé ni souscrit.

## 1. Objectif et résultat

Objectif (plan validé, ADR 0138) : que chaque page soit utilisable par un élève qui voit mal, qui navigue au clavier, qui utilise un lecteur d'écran ou qui agrandit le texte sur un petit téléphone. Puis le garder par des tests.

| Étape du plan                 | État      | Remarque                                                                                                                                                                                         |
| ----------------------------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1. Revue                      | **Faite** | `docs/accessibilite/revue-jalon-31.md` : 41 pages vérifiées, 4 écarts.                                                                                                                           |
| 2. Corrections et tests       | **Faite** | ADR 0139. Les 4 écarts corrigés ; toutes les pages vérifiées à chaque contrôle, 0 écart.                                                                                                         |
| 3. Entretien                  | **Faite** | ADR 0140. Vite 8.4.5 ; tests simulés des agents sur GitHub après chaque mise à jour de dépendances.                                                                                              |
| 4. Demande de fusion et bilan | **Faite** | [Poppy540/Plateforme-ENSEIGNEMENT#27](https://github.com/Poppy540/Plateforme-ENSEIGNEMENT/pull/27), **fusionnée par vous** le 2026-12-28 (`2221235`) ; `main` vert ; branche repartie de `main`. |

## 2. Ce qui a changé

- **Chaque page a son titre d'onglet**, par exemple « Mon plan de révision · Plateforme d'enseignement ». C'est la première chose que lit un lecteur d'écran. Avant, les 48 pages portaient toutes le même titre. Les titres sont fixes : jamais de prénom d'élève ni de nom de candidat, car l'historique d'un téléphone partagé en famille les garderait.
- **Les erreurs de connexion sont reliées à leur champ.** Le lecteur d'écran redit l'erreur quand l'élève revient sur le champ du numéro ou du code.
- **Toutes les pages sont vérifiées à chaque contrôle**, et une nouvelle page ne peut plus y échapper. Sur chacune :
  - l'audit WCAG 2.2 AA, en mode clair et en mode sombre ;
  - le parcours au clavier : repère visible, aucun piège ;
  - l'écran de 320 px, qui équivaut au texte agrandi à 200 % ;
  - le titre et la structure de la page.
- **Les agents sont testés sur GitHub après chaque mise à jour de dépendances**, en simulation, sans clé ni coût. Une mise à jour qui changerait leur comportement est arrêtée avant `main`.
- **Vite 8.4.5**, outil des tests.

## 3. Constats

- **L'application était déjà en bon état** grâce au travail du Jalon 7 (ADR 0054). La revue n'a trouvé aucune violation de l'audit, aucun contraste insuffisant en mode sombre, aucun débordement à 320 px et aucun piège au clavier. Les écarts trouvés étaient ceux qu'un audit automatique ne voit pas : titres d'onglet, lien entre une erreur et son champ.
- **Une fausse alerte a été écartée** : Tab parcourt le jour, le mois puis l'année d'un champ de date, et cela ressemblait à un piège.
- **Les deux vérifications de toutes les pages ne pouvaient pas tourner séparément.** La première validait le chapitre fictif, et la seconde ne trouvait plus le bouton de validation : 15 minutes perdues puis un échec. Elles partagent maintenant un seul parcours, et le contrôle complet reste sous 9 minutes.
- **Deux tests anciens échouaient au hasard** sur GitHub. C'étaient des défauts des tests, pas de l'application ; ils sont corrigés :
  - `exploitation.spec.ts` tapait la seconde question avant le retour de la première. React vidait alors le formulaire, et la question partait vide.
  - `referent.spec.ts` ouvrait la page de connexion avant la fin de la déconnexion. Il attend maintenant le retour à l'accueil, comme les autres tests.
- **Poids** : inchangés, à l'arrondi près (`/espace` 155 → 156 Ko sur 160, pour son titre).

## 4. Ce que vérifient les tests

| Série                  | Résultat                                                                                   | Commande           |
| ---------------------- | ------------------------------------------------------------------------------------------ | ------------------ |
| Contrôle complet       | 11 / 11 après l'étape 2 (8 min 52 s) ; contrôle rapide 6 / 6 après chaque modification     | `pnpm controler`   |
| Accessibilité et poids | 41 pages, 0 écart d'accessibilité ; toutes les pages dans leur budget                      | `pnpm test:e2e`    |
| Garde des titres       | 47 pages avec un titre fixe, aucun en double                                               | `pnpm test`        |
| Agents, sans coût      | Identiques ; non-conformes connus de la simulation seulement, vérifiés aussi sur GitHub    | `pnpm test:agents` |
| GitHub                 | Vérifications, analyse, mécanique et simulation des agents vertes sur les commits du jalon | —                  |

## 5. Ce qu'aucun test ne remplace

- **Une revue avec TalkBack** (le lecteur d'écran d'Android) par une personne qui l'utilise tous les jours, à organiser pendant le pilote.
- **Les vraies vidéos** : sous-titres exacts, voix, description de ce qui est montré. Le référent les relira quand un fournisseur vidéo sera choisi.
- **La clarté des textes** pour des élèves de 11 à 18 ans, avec le premier référent et le questionnaire du pilote.

## 6. Coûts

| Poste                                           | Estimation | Statut                                                    |
| ----------------------------------------------- | ---------- | --------------------------------------------------------- |
| Passages réels complets de toutes les batteries | ~121 USD   | Non lancés : clé, relecture des skills et accord attendus |
| Dépenses du jalon                               | 0 USD      | —                                                         |

## 7. Décisions et actions attendues du propriétaire

**Nouveau** :

- Demande du jalon fusionnée ; la n° 26 de Dependabot est fermée. Aucune demande ouverte.
- **Pendant le pilote** : l'essai avec un lecteur d'écran est déjà dans [Ce qui vous attend](../attentes-proprietaire.md). Si possible, le faire faire par une personne qui utilise TalkBack tous les jours.

Le reste est dans [Ce qui vous attend](../attentes-proprietaire.md), par urgence. D'abord : le juriste, la lettre de demande du curriculum, le premier référent, la relecture des deux skills, la clé API et l'accord sur le coût, les réglages de GitHub.
