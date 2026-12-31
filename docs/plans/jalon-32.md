# Plan du Jalon 32 — revue de sécurité des Jalons 25 à 31

**Statut** : validé par le propriétaire le 2026-12-28 (piste choisie, ADR 0141). Étape 1 faite : [revue](../securite/revue-jalon-32.md) — 0 critique, 0 élevé, 0 moyen, 2 faibles (S25 la bibliothèque Anthropic cherche une autre clé si la nôtre manque, S26 semver 6.3.1), 4 informations (S27-S30) ; aucune décision du propriétaire. Étape 2 faite (ADR 0142) : client Anthropic avec clé explicite et adresse fixée, sinon refus (S25, S30) ; semver 6.3.2 et js-yaml 4.3.3 imposés (S26, S31 trouvé pendant les corrections) ; exception minimatch (S27) ; durée maximale des tâches GitHub (S28) ; chacun avec un test. Aucune décision du propriétaire : étape 3 sans objet. Prochaine étape : étape 4.

**Objectif** : la dernière revue de sécurité date du Jalon 24 (`docs/securite/revue-jalon-24.md`) et couvrait les Jalons 16 à 23. Depuis, les Jalons 25 à 31 ont ajouté ou modifié :

- **l'application** :
  - lecture du fuseau et de la langue du pays par toutes les pages (`src/lib/serveur/affichage.ts`, connexion visiteur) ;
  - formatage des dates (`src/lib/dates.ts`) ;
  - tableau de bord et sort des données ;
  - préchargement des liens, titres d'onglet, erreurs reliées aux champs ;
- **la chaîne d'intégration** :
  - workflow `agents-dependances.yml` ;
  - délai de 7 jours pour Dependabot et pnpm ;
  - versions épinglées des actions ;
- **les dépendances** : Next.js 16.5.x, bibliothèque Anthropic 1.14 → 1.23, Supabase, Playwright, Vite.

Aucune migration de base depuis la 0051 (Jalon 24).

Le Jalon 32 relit tout cela **avant d'accueillir de vrais élèves mineurs**, corrige ce qui doit l'être, chaque fois avec un test, et renforce les garde-fous automatiques.

**Principes inchangés** :

- données fictives seulement ;
- aucun secret lu ni affiché ;
- aucun prompt d'agent modifié ;
- rien n'est déployé ni souscrit ;
- une correction qui change le comportement visible ou une règle du pilote passe par le propriétaire ;
- Claude Code ne fusionne aucune demande.

## Étapes (dans cet ordre)

| #   | Étape                      | Contenu                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Besoin du propriétaire                |
| --- | -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------- |
| 0   | Plan                       | Ce plan, l'ADR 0141 et `memory.md`.                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Validation (faite)                    |
| 1   | Revue                      | Relecture consignée dans `docs/securite/revue-jalon-32.md`, sur la grille des Jalons 16 et 24. **Application** : pages et fonctions modifiées (accès, entrées, données lues avant connexion, messages d'erreur sans fuite, titres sans donnée personnelle). **Intégration** : droits des workflows, déclencheurs, secrets, actions épinglées. **Dépendances** : audit, changements de comportement des versions prises. **Garde-fous** : ce que les contrôles automatiques couvrent ou non. | —                                     |
| 2   | Corrections et garde-fous  | Les constats sans décision sont corrigés, chacun avec un test. Garde-fous automatiques étendus là où la revue montre un trou.                                                                                                                                                                                                                                                                                                                                                               | —                                     |
| 3   | Décisions du propriétaire  | Seulement si un constat touche une règle, un comportement visible ou un coût : choix présentés avec une recommandation (décisions D21 et suivantes).                                                                                                                                                                                                                                                                                                                                        | Une réponse par décision, s'il y en a |
| 4   | Demande de fusion et bilan | Demande de fusion vers `main`, suivie jusqu'au vert ; bilan.                                                                                                                                                                                                                                                                                                                                                                                                                                | Relire, puis **fusionner vous-même**  |

Les passages réels des agents attendent toujours la clé et l'accord sur le coût.

## Décisions du propriétaire (2026-12-28)

1. **Piste retenue** : revue de sécurité des Jalons 25 à 31.
2. **Écartés pour ce jalon** : le comparatif d'hébergement, la pause.

## Hors Jalon 32

- Un test d'intrusion par un tiers : après le déploiement, avec l'accord du propriétaire sur le coût.
