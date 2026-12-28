# Plan du Jalon 31 — accessibilité revue

**Statut** : validé par le propriétaire le 2026-12-28 (piste choisie, ADR 0138). Étape 1 faite : revue `docs/accessibilite/revue-jalon-31.md` (41 pages : audit, mode sombre, clavier, écran de 320 px ; 4 écarts, E1 à E4). Étape 2 faite (ADR 0139) : titre d'onglet sur 47 pages et test de garde ; erreurs de connexion reliées au champ ; vérification complète (audit, mode sombre, clavier, 320 px) de toutes les pages dans le test des poids, 0 écart ; contrôle complet 11 / 11. Étape 3 faite (ADR 0140) : Vite 8.4.5 (n° 26) ; workflow `agents-dependances.yml`, tests simulés des 8 agents à chaque changement de dépendances, comparés à `tests/non-conformes-simulation.json`. Étape 4 faite : bilan `docs/bilans/jalon-31.md` ; demande n° 27 fusionnée par le propriétaire le 2026-12-28 (`2221235`), `main` vert. **Jalon terminé.**

**Objectif** : que chaque page soit utilisable par un élève qui voit mal, qui navigue au clavier, qui utilise un lecteur d'écran ou qui agrandit le texte sur un petit téléphone. Puis le garder par des tests.

Un audit automatique existe depuis le Jalon 7 (ADR 0054) : axe-core, normes WCAG A et AA, sur les pages de chaque public, aucune violation admise. Mais un audit automatique ne voit qu'une partie des problèmes, environ un tiers selon les spécialistes. Il ne vérifie ni l'ordre de passage au clavier, ni la visibilité du point de focus, ni la lecture à 200 % de zoom, ni que les messages d'erreur sont annoncés au lecteur d'écran.

**Règles** :

- Norme visée : WCAG 2.2 niveau AA.
- Aucune fonction retirée ; aucun budget de poids relevé sans décision du propriétaire.
- Les textes affichés restent en français et sans valeur propre à un pays (ADR 0012, pack pays).
- Claude Code ne fusionne aucune demande.

## Étapes (dans cet ordre)

| #   | Étape                      | Contenu                                                                                                                                                                                                                                                                                                                                                                                         | Besoin du propriétaire               |
| --- | -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------ |
| 0   | Plan                       | Ce plan, l'ADR 0138 et `memory.md`.                                                                                                                                                                                                                                                                                                                                                             | Validation (faite)                   |
| 1   | Revue                      | Pages couvertes par l'audit automatique comparées aux 41 pages. Revue de ce que l'audit ne voit pas, sur les parcours de l'élève, du parent et du référent : clavier (ordre, focus visible, aucun piège), lecteur d'écran (titres, noms des boutons, messages annoncés), zoom à 200 % et écran de 320 px, vidéo et transcription, bandeau hors ligne. Liste des écarts, chacun avec sa gravité. | —                                    |
| 2   | Corrections et tests       | Correction des écarts. Audit automatique étendu à toutes les pages ; tests de bout en bout du parcours de l'élève au clavier seul et en écran étroit agrandi. Poids des pages vérifiés.                                                                                                                                                                                                         | —                                    |
| 3   | Entretien                  | Demande n° 26 de Dependabot (Vite 8.4.5), ou celles qui l'auront remplacée. Tests des agents lancés aussi sur GitHub quand la bibliothèque Anthropic change (bilan du Jalon 29).                                                                                                                                                                                                                | —                                    |
| 4   | Demande de fusion et bilan | Demande de fusion vers `main`, suivie jusqu'au vert ; bilan court avec captures.                                                                                                                                                                                                                                                                                                                | Relire, puis **fusionner vous-même** |

Les passages réels des agents attendent toujours la clé. Une revue par des élèves ou des enseignants en situation de handicap reste souhaitable pendant le pilote : aucun test automatique ne la remplace.

## Décisions du propriétaire (2026-12-28)

1. **Piste retenue** : accessibilité revue.
2. **Écartée pour ce jalon** : la pause.
