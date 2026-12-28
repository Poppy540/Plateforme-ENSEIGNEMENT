# 0136 — Allègements des pages élèves : page introuvable sans `Link`, liens secondaires sans préchargement

- **Date** : 2026-12-24 · **Statut** : appliqué (Jalon 30, étape 2)

## Contexte

L'inventaire de l'étape 1 (`docs/performance/inventaire-jalon-30.md`) proposait trois allègements, A, B et C, pour regagner de la marge sous le budget de 160 Ko des pages élèves (ADR 0099). Chacun a été essayé séparément : d'abord avec une construction de production, puis avec la mesure dans le navigateur, qui fait foi.

## Décision

1. **A — Page « introuvable » sans `Link`** (`src/app/not-found.tsx`). Cette page fait partie de la racine : `Link` y ajoutait son code à toutes les pages, même à celles qui n'ont aucun lien de navigation. Elle utilise désormais un lien HTML simple. La règle `@next/next/no-html-link-for-pages` est désactivée pour cette seule ligne, avec la raison écrite à côté. Un test de garde (`faible-debit.test.ts`) empêche d'y remettre `Link`. Le réglage expérimental du découpage de Turbopack (`turbopackChunking`) a été essayé puis **écarté** : il gagnait moins, ajoutait des fichiers à télécharger et peut changer à chaque version de Next.js.
2. **B — Seules les actions principales sont préchargées sur les pages élèves.** Les liens de retour (« ← Retour », « ← Mon espace », « ← Mes cours », « ← Chapitres », retour au chapitre depuis le quiz, retour depuis Mes données) et les liens secondaires (Aide, Connecte-toi, Changer de numéro, choix du pays dans l'Aide, activation d'un référent) sont en `prefetch={false}`. Restent préchargés : Se connecter, Mes cours, Mon plan de révision, Quiz du chapitre. C'est la règle des ADR 0124 et 0133, étendue.
3. **C — Page d'erreur générale de la plateforme : écartée.** Elle remplaçait bien celle de Next.js, mais les éléments de celle-ci restent dans le fichier de React, car d'autres parties du cadre s'en servent. Le gain mesuré est nul ; le fichier n'a pas été gardé.

## Résultats (mesure dans le navigateur, Ko au premier chargement, budget 160)

| Page                      | Jalon 29 | Jalon 30 | Écart |
| ------------------------- | -------- | -------- | ----- |
| leçon                     | 158      | 156      | −2    |
| `/aide`                   | 158      | 151      | −7    |
| `/espace`                 | 155      | 155      | 0     |
| `/inscription`            | 155      | 151      | −4    |
| `/catalogue`              | 156      | 154      | −2    |
| quiz                      | 155      | 153      | −2    |
| `/espace/plan`            | 155      | 153      | −2    |
| `/`                       | 154      | 152      | −2    |
| `/espace/mes-donnees`     | 154      | 152      | −2    |
| `/connexion`              | 153      | 151      | −2    |
| unité du catalogue        | 153      | 151      | −2    |
| `/hors-ligne`             | 151      | 147      | −4    |
| `/connexion/code`         | 151      | 149      | −2    |
| `/espace/questionnaire`   | 151      | 149      | −2    |
| `/parent/rapport`         | 151      | 147      | −4    |
| `/parent/rapports/accord` | 149      | 145      | −4    |
| `/parent/confirmer`       | 149      | 145      | −4    |

**La page la plus lourde passe de 158 à 156 Ko : 4 Ko de marge au lieu de 2.** C'est moins que les 4 à 6 Ko espérés. L'inventaire avait surestimé A : il lisait les fichiers annoncés par la construction, et non ceux que le navigateur télécharge vraiment. Aucun budget n'est relevé.

## Vérifications

- Contrôle complet 11 / 11 : tests hors ligne et test des poids compris.
- Le service worker garde les pages entières à la navigation ; il ne dépend pas des préchargements (`public/sw.js`).

## Conséquences

- Un clic sur un lien de retour ou secondaire prend un aller-retour de plus. Le bouton « précédent » du téléphone reste instantané.
- La marge reste faible : la leçon (156 Ko) et `/espace` (155 Ko) sont les premières à surveiller lors de la prochaine mise à jour de Next.js.
- Pour mesurer un allègement, se fier au test des poids dans le navigateur, pas aux statistiques de la construction.
