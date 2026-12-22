# 0133 — Mises à jour de décembre : actions, Next.js 16.5 et liens secondaires de l'espace élève

- **Date** : 2026-12-22 · **Statut** : appliqué (Jalon 29, étape 1)

## Contexte

Dependabot propose deux demandes : la n° 19 (3 actions GitHub) et la n° 20 (8 mises à jour). Toutes ces versions ont au moins 7 jours (la plus récente, Prettier 3.10.3, date du 14 décembre).

## Décision

1. **Actions** : setup-node 7.2.0, CodeQL 4.39.6 (init et analyse), épinglées par empreinte comme avant.
2. **Mises à jour, sauf la bibliothèque Anthropic**, traitée à l'étape 2 :
   - Next.js 16.5.1 et eslint-config-next 16.5.1 ;
   - Supabase 2.120.0 ;
   - Playwright 1.66.0 ;
   - types de Node.js 22.20.8 (toujours 22.x, ADR 0125) ;
   - Prettier 3.10.3 ;
   - Vite 8.4.2.

   Notes de Next.js 16.5 lues dans `node_modules/next/dist/docs/` : l'option `experimental.lockDistDir` disparaît (non utilisée ici), et `prefetch` accepte de nouvelles valeurs. Aucune modification du code n'est nécessaire.

3. **Poids** : les 41 pages ont été mesurées avant et après. Chaque page prend environ 2 Ko de JavaScript, ce qui vient du cadre lui-même. La page `/espace` passait de 158 à 160 Ko, soit exactement son budget, sans aucune marge. Elle préchargeait les pages de ses 5 liens. **Les liens secondaires (Mes données, questionnaire, Aide) ne sont plus préchargés**, comme l'ADR 0124 l'a fait pour les pages chargées de liens. Les deux liens principaux, Mes cours et Mon plan de révision, le restent. `/espace` revient à **155 Ko**. **Aucun budget n'est relevé.**

## Vérifications

- Contrôle complet 11 / 11 avec les nouvelles versions, avant l'allègement de `/espace`.
- Test des poids relancé après l'allègement : toutes les pages sont dans leur budget. Les plus lourdes des pages élèves (`/aide` et la leçon) sont à 158 Ko sur 160.

## Conséquences

- La marge des pages élèves se réduit à 2 Ko. Une prochaine hausse du cadre demandera un allègement ailleurs, ou une décision du propriétaire.
- Ouvrir Mes données, le questionnaire ou l'Aide depuis l'espace prend un aller-retour de plus au clic.
