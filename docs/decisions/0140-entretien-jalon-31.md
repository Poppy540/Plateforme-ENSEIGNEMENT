# 0140 — Entretien du Jalon 31 : Vite 8.4.5, tests simulés des agents après chaque mise à jour

- **Date** : 2026-12-28 · **Statut** : appliqué (Jalon 31, étape 3)

## Contexte

- Dependabot propose Vite 8.4.5 (demande n° 26). Cette version, publiée le 21 décembre, a 7 jours ; la 8.4.6, plus récente, n'est pas prise.
- Le bilan du Jalon 29 relevait un manque : les tests des agents ne tournent sur GitHub que si un fichier des agents change, pas quand leur bibliothèque (`@anthropic-ai/sdk`) est mise à jour. Jusqu'ici, Claude Code les lançait à la main à chaque mise à jour.

## Décision

1. **Vite 8.4.5**, outil des tests unitaires seulement : rien n'en part dans les pages.
2. **Nouveau workflow `agents-dependances.yml`**. Il lance les tests simulés des 8 agents quand `package.json` ou `pnpm-lock.yaml` changent, sur un envoi comme sur une demande de fusion. Il est sans clé et sans coût.
   - Le résultat est comparé à la liste des non-conformes attendus en simulation (`tests/non-conformes-simulation.json`), inchangée depuis le Jalon 2. Une liste différente fait échouer, qu'il y ait un non-conforme de plus ou de moins. Une batterie qui n'aboutit pas fait aussi échouer.
   - Ce n'est pas `tests-agents.yml` qui reçoit ces déclencheurs. Si le propriétaire activait un jour les passages réels (variable `TESTS_AGENTS_REELS`), chaque mise à jour de dépendance y lancerait un passage **payant**. Le nouveau workflow n'a ni secret ni mode réel.

## Conséquences

- Une mise à jour de Dependabot qui changerait le comportement simulé d'un agent est arrêtée avant d'arriver dans `main`.
- Si un scénario simulé change volontairement, la liste attendue se met à jour dans le même commit, avec sa raison.
- Les passages réels attendent toujours la clé et l'accord sur le coût.
