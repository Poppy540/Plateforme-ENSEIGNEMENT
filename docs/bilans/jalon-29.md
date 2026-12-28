# Bilan du Jalon 29

**Dates** : 2026-12-22 · **Branche** : `claude/gabon-education-platform-ldrr4p` · **Données** : fictives uniquement ; rien n'est déployé ni souscrit.

## 1. Objectif et résultat

Objectif (plan validé, ADR 0132) : vérifier les deux demandes de Dependabot, les appliquer sur la branche de travail, puis les amener dans `main` par une demande de fusion que vous fusionnez.

| Étape du plan                 | État      | Remarque                                                                                                                                                                                         |
| ----------------------------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1. Actions et mises à jour    | **Faite** | ADR 0133. Next.js 16.5.1, Playwright 1.66.0 et le reste ; poids des 41 pages comparés ; aucun budget relevé.                                                                                     |
| 2. Bibliothèque Anthropic     | **Faite** | ADR 0134. 1.21.0 ; aucune modification du code ; tests simulés des 8 agents identiques à ceux de la 1.14.0.                                                                                      |
| 3. Demande de fusion et bilan | **Faite** | [Poppy540/Plateforme-ENSEIGNEMENT#21](https://github.com/Poppy540/Plateforme-ENSEIGNEMENT/pull/21), **fusionnée par vous** le 2026-12-22 (`13a8a98`) ; `main` vert ; branche repartie de `main`. |

## 2. Ce qui a changé

- **Actions GitHub** : setup-node 7.2.0, CodeQL 4.39.6.
- **Application** : Next.js 16.5.1, Supabase 2.120.0, Playwright 1.66.0, types de Node.js 22.20.8, eslint-config-next 16.5.1, Prettier 3.10.3, Vite 8.4.2.
- **Agents** : bibliothèque Anthropic 1.21.0 au lieu de 1.20.0. pnpm prend la dernière version publiée depuis plus de 7 jours.
- **Espace élève** : les liens Mes données, questionnaire et Aide ne téléchargent plus leur page à l'avance. Ils la chargent au clic. Mes cours et Mon plan de révision restent préchargés.

## 3. Constats

- **Chaque page prend environ 2 Ko** de JavaScript, qui viennent de Next.js 16.5 lui-même. `/espace` arrivait pile à son budget (160 Ko). Sans le préchargement de ses liens secondaires, elle revient à 155 Ko.
- **La marge des pages élèves est mince** : les plus lourdes (`/aide`, la leçon) sont à 158 Ko sur 160. Une prochaine hausse du cadre demandera un autre allègement, ou votre décision. Aucun budget n'a été relevé.
- **Bibliothèque Anthropic** : les réponses des agents arrivent en flux, que la bibliothèque ne renvoie jamais. Seul le juge des tests réels fait un appel simple. Si sa réponse est coupée, elle est redemandée : au pire, un verdict est payé deux fois.
- **Les tests des agents sur GitHub** ne se lancent que si leurs fichiers changent : une mise à jour de la seule bibliothèque ne les déclenche pas. Je les ai lancés ici pour les 8 agents. On pourra ajouter `package.json` à leur déclenchement lors d'un prochain jalon.

## 4. Ce que vérifient les tests

| Série             | Résultat                                                                                                            | Commande             |
| ----------------- | ------------------------------------------------------------------------------------------------------------------- | -------------------- |
| Contrôle complet  | 11 / 11 avec les nouvelles versions (2026-12-22) ; contrôle rapide 6 / 6 après chaque modification                  | `pnpm controler`     |
| Poids             | 41 pages mesurées avant et après ; test des poids relancé après l'allègement de `/espace` : toutes dans leur budget | `pnpm mesurer:pages` |
| Agents, sans coût | Identiques à la 1.14.0 ; seuls restent non conformes les scénarios connus de la simulation                          | `pnpm test:agents`   |
| Version d'API     | Garde `version-api.test.ts` (ADR 0126)                                                                              | `pnpm test`          |
| GitHub            | Vérifications et analyse vertes sur les commits des étapes 1 et 2                                                   | —                    |

## 5. Coûts

| Poste                                           | Estimation | Statut                                                    |
| ----------------------------------------------- | ---------- | --------------------------------------------------------- |
| Passages réels complets de toutes les batteries | ~121 USD   | Non lancés : clé, relecture des skills et accord attendus |
| Dépenses du jalon                               | 0 USD      | —                                                         |

## 6. Décisions et actions attendues du propriétaire

**Nouveau** :

- **Demandes de Dependabot : ne pas les fusionner directement.** Les n° 19 et 20 sont fermées. Dependabot a déjà ouvert deux nouvelles demandes, des correctifs :
  - [Poppy540/Plateforme-ENSEIGNEMENT#22](https://github.com/Poppy540/Plateforme-ENSEIGNEMENT/pull/22) : CodeQL 4.39.7 ;
  - [Poppy540/Plateforme-ENSEIGNEMENT#23](https://github.com/Poppy540/Plateforme-ENSEIGNEMENT/pull/23) : Next.js 16.5.2, types de React 19.3.4, eslint-config-next 16.5.2, Vite 8.4.4.
  - Elles seront traitées au prochain passage de mises à jour, en surveillant le poids des pages élèves (158 Ko sur 160).

Le reste est dans [Ce qui vous attend](../attentes-proprietaire.md), par urgence. D'abord : le juriste, la lettre de demande du curriculum, le premier référent, la relecture des deux skills, la clé API et l'accord sur le coût, les réglages de GitHub.
