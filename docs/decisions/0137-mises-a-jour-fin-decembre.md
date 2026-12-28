# 0137 — Mises à jour de fin décembre : CodeQL 4.39.7, Next.js 16.5.3, bibliothèque Anthropic 1.23.0

- **Date** : 2026-12-28 · **Statut** : appliqué (Jalon 30, étape 3)

## Contexte

Dependabot propose deux demandes : la n° 22 (CodeQL 4.39.7) et la n° 24, qui a remplacé la n° 23 prévue dans le plan. Toutes ces versions ont au moins 10 jours ; la plus récente, la bibliothèque Anthropic 1.23.0, date du 18 décembre.

## Décision

1. **Actions** : CodeQL 4.39.7 (init et analyse), épinglé par empreinte.
2. **Mises à jour** : Next.js 16.5.3 et eslint-config-next 16.5.3, Playwright 1.66.1, types de React 19.3.4, Vite 8.4.4.
3. **Bibliothèque Anthropic 1.21.0 → 1.23.0**. Journal des changements relu :
   - 1.22 corrige le décompte des jetons après un repli côté serveur. Les agents utilisent ce repli (`server-side-fallback-2026-07-01`) : les coûts relevés seront plus justes.
   - 1.23 supprime d'anciennes valeurs d'en-tête « beta », mais pas celle qu'utilisent les agents.
   - Le reste touche des outils et services non utilisés ici : outils de fichiers des agents gérés, mémoire, analyses d'usage, MCP.
   - Aucune modification du code.

## Vérifications

- Contrôle complet 11 / 11.
- Poids des pages élèves **inchangés** par Next.js 16.5.3 : la plus lourde reste à 156 Ko sur 160.
- Tests simulés des 8 agents identiques : seuls restent non conformes les scénarios connus de la simulation.

## Conséquences

Dependabot fermera de lui-même les demandes n° 22 et 24 quand ces versions seront dans `main`.
