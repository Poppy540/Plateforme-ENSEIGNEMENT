# Plan du Jalon 29 — mises à jour de décembre

**Statut** : validé par le propriétaire le 2026-12-22 (piste choisie, ADR 0132). Étape 1 faite (ADR 0133) : actions et 7 mises à jour appliquées (Next.js 16.5.1, Playwright 1.66.0…) ; +2 Ko par page dus au cadre ; `/espace` arrivait pile à son budget, ses liens secondaires ne sont plus préchargés (155 / 160 Ko) ; aucun budget relevé ; contrôle complet 11 / 11. Étape 2 faite (ADR 0134) : bibliothèque Anthropic 1.21.0 (pnpm prend la dernière version de plus de 7 jours), journal des changements 1.15 à 1.21 relu, aucune modification du code, tests simulés des 8 agents identiques à la 1.14.0. Étape 3 faite : bilan `docs/bilans/jalon-29.md` ; demande n° 21 fusionnée par le propriétaire le 2026-12-22 (`13a8a98`), `main` vert. **Jalon terminé.**

**Objectif** : Dependabot propose deux demandes de mise à jour. Aucune n'est fusionnée.

| Demande                                                                                            | Contenu                                                                                                                                                           |
| -------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Poppy540/Plateforme-ENSEIGNEMENT#19](https://github.com/Poppy540/Plateforme-ENSEIGNEMENT/pull/19) | 3 actions GitHub : setup-node 7.2.0, CodeQL 4.39.6 (init et analyse)                                                                                              |
| [Poppy540/Plateforme-ENSEIGNEMENT#20](https://github.com/Poppy540/Plateforme-ENSEIGNEMENT/pull/20) | 8 mises à jour : Next.js 16.5.1, bibliothèque Anthropic 1.20.0, Supabase 2.120.0, Playwright 1.66.0, types de Node.js 22.20.8, eslint-config-next, Prettier, Vite |

Le Jalon 29 les applique sur la branche de travail, chacune vérifiée. Il les amène ensuite dans `main` par une demande de fusion que le propriétaire fusionne. Dependabot ferme alors de lui-même ses deux demandes.

**Règles** :

- Seulement des versions publiées depuis au moins 7 jours (ADR 0128 et 0129).
- **Aucun budget de poids n'est relevé sans décision du propriétaire** : une page trop lourde est d'abord allégée.
- Aucun appel réel à l'API sans la clé et l'accord sur le coût.
- Claude Code ne fusionne aucune demande, ni la sienne ni celles de Dependabot.

## Étapes (dans cet ordre)

| #   | Étape                      | Contenu                                                                                                                                                                                                                                                                                                                              | Besoin du propriétaire                      |
| --- | -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------- |
| 0   | Plan                       | Ce plan, l'ADR 0132 et `memory.md`.                                                                                                                                                                                                                                                                                                  | Validation (faite)                          |
| 1   | Actions et mises à jour    | Les 3 actions (n° 19) et les 7 mises à jour hors bibliothèque Anthropic (n° 20). Lecture des notes de version de Next.js 16.5 et de Playwright 1.66, dont le navigateur de cet environnement. Contrôle complet et poids des 41 pages comparés avant / après. Si une page dépasse son budget sans allègement possible : décision D21. | D21 seulement si l'allègement ne suffit pas |
| 2   | Bibliothèque Anthropic     | 1.14.0 → 1.20.0 : lecture des changements, test de garde de la version d'API (ADR 0126), batteries simulées de tous les agents. L'appel réel reste à confirmer à la première clé.                                                                                                                                                    | —                                           |
| 3   | Demande de fusion et bilan | Demande de fusion vers `main`, suivie jusqu'au vert ; bilan court.                                                                                                                                                                                                                                                                   | Relire, puis **fusionner vous-même**        |

Les passages réels des agents attendent toujours la clé.

## Décisions du propriétaire (2026-12-22)

1. **Piste retenue** : les mises à jour de décembre.
2. **Écartés pour ce jalon** :
   - l'accessibilité revue ;
   - la pause.
