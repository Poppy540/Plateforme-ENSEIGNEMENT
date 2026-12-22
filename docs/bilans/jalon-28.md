# Bilan du Jalon 28

**Dates** : 2026-12-10 → 2026-12-17 · **Branche** : `claude/gabon-education-platform-ldrr4p` · **Données** : fictives uniquement ; rien n'est déployé ni souscrit.

## 1. Objectif et résultat

Objectif (plan validé, ADR 0130) : chaque date et chaque heure affichée suit le pays du déploiement, lu dans son pack, jamais dans le code. Puis amener le tout dans `main` par une demande de fusion que vous fusionnez.

| Étape du plan                 | État      | Remarque                                                                                                                                                                                         |
| ----------------------------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1. Un seul outil d'affichage  | **Faite** | ADR 0131. 24 fichiers passent par `src/lib/dates.ts` ; un test refuse tout format écrit ailleurs.                                                                                                |
| 2. Vérifications              | **Faite** | Test de bout en bout, capture, poids des 41 pages comparés avant / après.                                                                                                                        |
| 3. Demande de fusion et bilan | **Faite** | [Poppy540/Plateforme-ENSEIGNEMENT#18](https://github.com/Poppy540/Plateforme-ENSEIGNEMENT/pull/18), **fusionnée par vous** le 2026-12-22 (`aa08d24`) ; `main` vert ; branche repartie de `main`. |

## 2. Ce qui a changé

- **Au Gabon, les heures sont à l'heure de Libreville** : journal, critères, décisions du référent, rapports aux parents, plan de révision. La mention « (UTC) » a disparu.
- **Près de minuit, les dates ne glissent plus** : un événement de 23 h 30 en heure universelle s'affiche le lendemain à 00:30, comme dans le pays.
- **Les jours du calendrier ne bougent jamais** (dates du pilote, preuves des conditions), quel que soit le fuseau.
- **Copies hors ligne** : l'heure affichée est celle du téléphone de l'élève.
- **Un nouveau pays n'a rien à changer dans le code** pour ses dates : son `pays.yaml` (fuseau et langue) suffit.
- **Votre liste d'attentes** : la question facultative « heures du journal à l'heure du pays ? » (Jalon 22) est réglée et retirée.

![Note du journal écrite à 23 h 30 en heure universelle, affichée le 9 décembre à 00:30](../demo/jalon-28/01-journal-heure-du-pays.png)

## 3. Constats

- **Les dates restent enregistrées en heure universelle** dans la base ; seul l'affichage change.
- **Après l'import d'un autre pack, il faut redémarrer l'application** : le fuseau et la langue sont lus une fois, comme après `pnpm base:fuseau`.
- **La langue des pages reste le français** (`lang="fr"`) : l'interface est écrite en français (ADR 0012). Le pack règle seulement la façon d'écrire les dates.
- **Poids** : 3 pages d'élève prennent 1 Ko (connexion, espace, plan de révision), parce que l'outil des dates sert aussi aux copies hors ligne. Toutes restent dans leur budget ; aucun budget n'a été relevé.

## 4. Ce que vérifient les tests

| Série            | Résultat                                                                                      | Commande         |
| ---------------- | --------------------------------------------------------------------------------------------- | ---------------- |
| Contrôle complet | 11 / 11 (2026-12-16), contrôle rapide 6 / 6 après chaque modification                         | `pnpm controler` |
| Tests des dates  | Packs du Gabon et fictifs, minuit, changement d'heure, fuseau vide ou inconnu, plusieurs pays | `pnpm test`      |
| Garde            | Aucun format de date, fuseau ni langue régionale écrit ailleurs que dans `src/lib/dates.ts`   | `pnpm test`      |
| Bout en bout     | `heure-du-pays.spec.ts` ; poids de toutes les pages dans leur budget                          | `pnpm test:e2e`  |
| GitHub           | Vérifications et analyse vertes sur le dernier commit                                         | —                |

## 5. Coûts

| Poste                                           | Estimation | Statut                                                    |
| ----------------------------------------------- | ---------- | --------------------------------------------------------- |
| Passages réels complets de toutes les batteries | ~121 USD   | Non lancés : clé, relecture des skills et accord attendus |
| Dépenses du jalon                               | 0 USD      | —                                                         |

## 6. Décisions et actions attendues du propriétaire

**Nouveau** :

- **Demandes de Dependabot : ne pas les fusionner directement.** Les n° 16 et 17 ont été remplacées par :
  - [Poppy540/Plateforme-ENSEIGNEMENT#19](https://github.com/Poppy540/Plateforme-ENSEIGNEMENT/pull/19) : actions GitHub (setup-node 7.2.0, CodeQL 4.39.6) ;
  - [Poppy540/Plateforme-ENSEIGNEMENT#20](https://github.com/Poppy540/Plateforme-ENSEIGNEMENT/pull/20) : 8 mises à jour, dont Next.js 16.5.1, la bibliothèque Anthropic 1.20.0 et Playwright 1.66.0.
  - Elles seront relues et testées dans un prochain passage de mises à jour : la bibliothèque Anthropic se relit comme une mise à jour d'agents, et Next.js est le cadre de toute l'application.

Le reste est dans [Ce qui vous attend](../attentes-proprietaire.md), par urgence. D'abord : le juriste, la lettre de demande du curriculum, le premier référent, la relecture des deux skills, la clé API et l'accord sur le coût, les réglages de GitHub.
