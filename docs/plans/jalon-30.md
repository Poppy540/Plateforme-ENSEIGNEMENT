# Plan du Jalon 30 — pages élèves plus légères

**Statut** : validé par le propriétaire le 2026-12-22 (piste choisie, ADR 0135). Étape 1 faite : inventaire `docs/performance/inventaire-jalon-30.md` (le cadre fait plus de 90 % du poids ; trois allègements chiffrés : doublon de `Link` ~3 Ko sur 12 pages, préchargement des liens de retour ~2 Ko par lien, page d'erreur générale ~1 Ko ; gain attendu 4 à 6 Ko). Étape 2 faite (ADR 0136) : page introuvable sans `Link` (−4 Ko sur les pages sans lien), liens de retour et secondaires sans préchargement (−2 Ko par lien) ; page d'erreur générale et réglage expérimental de Turbopack écartés (gain nul ou moindre) ; page la plus lourde 158 → 156 Ko ; aucun budget relevé ; contrôle complet 11 / 11. Étape 3 faite (ADR 0137) : CodeQL 4.39.7 (n° 22) ; Next.js 16.5.3, bibliothèque Anthropic 1.23.0, Playwright 1.66.1, types de React, eslint-config-next, Vite 8.4.4 (n° 24, qui a remplacé la n° 23) ; poids inchangés ; contrôle complet 11 / 11 ; tests simulés des agents inchangés. Étape 4 faite : bilan `docs/bilans/jalon-30.md` ; demande n° 25 fusionnée par le propriétaire le 2026-12-28 (`5185119`), `main` vert. **Jalon terminé.**

**Objectif** : regagner de la marge sous le budget des pages vues par les élèves, les parents et les visiteurs (160 Ko au premier chargement, ADR 0099), sans retirer aucune fonction. Ensuite, intégrer les mises à jour suivantes de Dependabot sans relever de budget.

Aujourd'hui, les pages élèves les plus lourdes pèsent 158 Ko : `/aide` et la leçon. Environ 145 Ko sont du JavaScript, qui vient surtout du cadre (Next.js, React). Chaque version de Next.js en ajoute un peu : +2 Ko au Jalon 29. Sans marge, la prochaine mise à jour forcera un choix entre retirer une fonction et relever un budget.

**Règles** :

- **Aucun budget n'est relevé sans décision du propriétaire.**
- Aucune fonction retirée et aucune page dégradée : le mode hors ligne, l'accessibilité et les tests de bout en bout restent identiques.
- Seulement des versions publiées depuis au moins 7 jours (ADR 0128 et 0129).
- Claude Code ne fusionne aucune demande.

## Étapes (dans cet ordre)

| #   | Étape                      | Contenu                                                                                                                                                                                                                                                                                         | Besoin du propriétaire                            |
| --- | -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| 0   | Plan                       | Ce plan, l'ADR 0135 et `memory.md`.                                                                                                                                                                                                                                                             | Validation (faite)                                |
| 1   | Ce qui pèse                | Inventaire du JavaScript envoyé par les pages élèves : part du cadre, composants « client » de la plateforme (hors ligne, formulaires), code partagé chargé partout. Liste chiffrée des allègements possibles, chacun avec son gain et son risque.                                              | —                                                 |
| 2   | Allègements                | Les allègements sans perte : code client chargé seulement là où il sert, composants rendus côté serveur quand rien n'y est interactif, préchargements inutiles. Poids des 41 pages comparés avant / après ; contrôle complet. Si le gain reste faible, la question vient au propriétaire (D21). | D21 seulement si les allègements ne suffisent pas |
| 3   | Mises à jour suivantes     | Les demandes n° 22 (CodeQL 4.39.7) et n° 23 (Next.js 16.5.2, types de React, eslint-config-next, Vite 8.4.4), ou celles qui les auront remplacées, vérifiées comme au Jalon 29.                                                                                                                 | —                                                 |
| 4   | Demande de fusion et bilan | Demande de fusion vers `main`, suivie jusqu'au vert ; bilan court.                                                                                                                                                                                                                              | Relire, puis **fusionner vous-même**              |

Les passages réels des agents attendent toujours la clé.

## Décisions du propriétaire (2026-12-22)

1. **Piste retenue** : pages élèves plus légères.
2. **Écartés pour ce jalon** :
   - l'accessibilité revue ;
   - la pause.
