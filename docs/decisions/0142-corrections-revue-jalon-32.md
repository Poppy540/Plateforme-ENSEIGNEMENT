# 0142 — Corrections de la revue de sécurité du Jalon 32

- **Date** : 2026-12-31 · **Statut** : appliqué (Jalon 32, étape 2) · Suite de l'ADR 0141.

## Contexte

La revue `docs/securite/revue-jalon-32.md` a relevé 2 constats faibles (S25, S26) et 4 pour information (S27 à S30). Pendant les corrections, l'audit a signalé une nouvelle faille élevée dans js-yaml, publiée après la revue : c'est S31.

## Décision

1. **S25 et S30 — client de l'API Claude** (`src/lib/agents/client-anthropic.ts`). Le seul endroit qui crée un client Anthropic :
   - il passe explicitement la clé `ANTHROPIC_API_KEY`. Elle devient le seul identifiant : la bibliothèque ne cherche plus d'autre compte (profils, fichiers d'identifiants du serveur, fédération d'identité) ;
   - sans clé, il refuse de créer le client avec un message clair, plutôt que d'appeler au nom d'un compte inconnu ;
   - il fixe l'adresse officielle de l'API : une variable `ANTHROPIC_BASE_URL` posée sur le serveur n'enverrait plus la clé ailleurs. C'est plus sûr que la vérification de `pnpm verifier:production` envisagée dans la revue, qui ne protégeait qu'au moment de la vérification ;
   - un test refuse tout autre `new Anthropic(` dans `src/` et `scripts/`. Tous les appels au modèle, ceux des agents comme ceux du juge des tests, passent donc par lui.
2. **S26 — semver** : version 6.3.2 imposée (`pnpm.overrides`), publiée le 2 novembre.
3. **S31 — js-yaml** (GHSA-2xrw-5p2q-h55j, élevée), utilisé seulement par ESLint : version 4.3.3 imposée, publiée le 6 décembre. Sans elle, l'audit rendait le contrôle complet rouge, sur `main` aussi. La plateforme lit ses fichiers YAML avec un autre paquet (`yaml`).
4. **S27 — minimatch** (GHSA-c859-jr93-m5j4, modérée), dans ESLint seulement : exception écrite dans `exceptions-audit.json`, même raison et même échéance (2027-01-31) que la précédente.
5. **S28 — durée maximale des tâches GitHub** : 15 à 30 minutes, 120 pour le passage réel des agents. Un test exige une durée d'au plus 2 heures pour chaque tâche.
6. **S29** : pas de changement de code. Le propriétaire relit chaque demande avant de la fusionner, et tout bilan nomme un changement de la liste attendue des tests simulés.

## Conséquences

- Les deux remplacements de version (`pnpm.overrides`) sont à retirer quand Next.js et ESLint embarqueront eux-mêmes les versions corrigées. L'audit et Dependabot le signaleront.
- L'exception minimatch expire le 2027-01-31 : l'audit échouera alors si ESLint n'a pas adopté minimatch 11, et il faudra décider à nouveau.
