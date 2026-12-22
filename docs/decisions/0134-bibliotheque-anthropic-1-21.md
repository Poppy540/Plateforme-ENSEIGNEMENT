# 0134 — Bibliothèque Anthropic 1.21.0

- **Date** : 2026-12-22 · **Statut** : appliqué (Jalon 29, étape 2)

## Contexte

Dependabot propose la bibliothèque Anthropic 1.20.0, à la place de la 1.14.0 en service. pnpm, qui accepte toute version 1.x publiée depuis au moins 7 jours (ADR 0129), installe la **1.21.0** (publiée le 14 décembre). Les agents n'ont encore jamais fait d'appel réel : cette mise à jour se juge sur le journal des changements et sur les tests simulés.

## Ce qui change (1.15 à 1.21) et ce que cela fait ici

| Changement                                                               | Effet sur la plateforme                                                                                                                                                                                                                            |
| ------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1.15 : modèles Claude Sonnet 4.5 retirés                                 | Aucun : les agents utilisent `claude-opus-5-5` par défaut ; la table des coûts cite aussi `claude-sonnet-5-5` et `claude-haiku-4-5`, toujours présents.                                                                                            |
| 1.17 : une réponse coupée en cours de route est redemandée               | Les agents passent par un flux (`modele.ts`), que la bibliothèque ne renvoie jamais. Seul le juge des tests réels (`juge.ts`) fait un appel simple : au pire, un verdict est payé deux fois, ce qui reste négligeable devant les ~121 USD estimés. |
| 1.17 : une connexion qui tombe pendant un flux lève `APIConnectionError` | Aucun code ne cherchait l'ancienne erreur.                                                                                                                                                                                                         |
| 1.17 : `CredentialsError` sans clé                                       | La clé reste lue dans `ANTHROPIC_API_KEY` ; le message d'erreur est seulement plus clair.                                                                                                                                                          |
| 1.19 : un flux sans données pendant 5 minutes est coupé                  | Une réponse d'agent n'approche pas cette durée ; réglage laissé par défaut.                                                                                                                                                                        |
| 1.21 : la clé n'apparaît plus dans les erreurs d'en-tête                 | Plus sûr ; rien à faire.                                                                                                                                                                                                                           |

Le reste concerne des services que la plateforme n'utilise pas : administration, rapports d'usage, Managed Agents, connecteurs.

## Vérifications

- Types et 380 tests unitaires, dont la garde de la version d'API (`version-api.test.ts`, ADR 0126).
- Tests simulés des 8 agents : résultats identiques à ceux de la version 1.14.0, relancés pour comparer. Seuls restent non conformes les scénarios connus de la simulation (Professeur TC-02, TC-09, TC-10, PR-03, PR-06 ; Évaluateur EV-02 à EV-04, EF-01, EF-02 ; Coordinateur CM-02, CM-12, CM-16).
- L'appel réel reste à confirmer à la première clé, avec l'accord du propriétaire sur le coût.

## Conséquences

La demande n° 20 de Dependabot sera remplacée par ce qu'apportera la demande de fusion du jalon. Elle reste à ne pas fusionner directement.
