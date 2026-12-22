# Plan du Jalon 28 — heure et langue du pays

**Statut** : validé par le propriétaire le 2026-12-10 (piste choisie, ADR 0130). Étape 1 faite (ADR 0131) : un seul module `src/lib/dates.ts`, 24 fichiers convertis, test de garde, tests sur les packs du Gabon et fictifs ; question facultative des heures du journal réglée ; contrôle complet 11 / 11. Étape 2 faite : test de bout en bout `heure-du-pays.spec.ts` (note de 23 h 30 en heure universelle affichée le lendemain à 00:30), capture `docs/demo/jalon-28/`, poids des 41 pages comparés avant / après (3 pages à +1 Ko, toutes dans leur budget). Étape 3 faite : bilan `docs/bilans/jalon-28.md` ; demande n° 18 fusionnée par le propriétaire le 2026-12-22 (`aa08d24`), `main` vert. **Jalon terminé.**

**Objectif** : chaque date et chaque heure affichée suit le pays du déploiement, lu dans son pack, jamais dans le code.

Aujourd'hui, une vingtaine de pages les affichent en heure universelle et dans un format écrit dans le code (« fr-FR », `timeZone: "UTC"`). Au Gabon (une heure d'avance), une action faite à 10 h dans le journal de l'administration apparaît à 9 h. Près de minuit, une date peut même changer de jour. Le pack a déjà ce qu'il faut : `fuseau_horaire` et `langue_enseignement` dans `pays.yaml`.

**Règles** :

- Aucune valeur propre à un pays dans le code (test de garde existant).
- Les dates restent enregistrées en heure universelle dans la base ; seul l'affichage change.
- Aucun budget de poids de page n'est relevé sans décision du propriétaire.
- Rien n'est déployé.

## Étapes (dans cet ordre)

| #   | Étape                      | Contenu                                                                                                                                                                                                                                                                                                                  | Besoin du propriétaire               |
| --- | -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------ |
| 0   | Plan                       | Ce plan, l'ADR 0130 et `memory.md`.                                                                                                                                                                                                                                                                                      | Validation (faite)                   |
| 1   | Un seul outil d'affichage  | Un module qui formate dates et heures avec le fuseau et la langue du pack du déploiement. Toutes les pages l'utilisent à la place des formats écrits en dur. Un test de garde refuse tout nouveau format écrit ailleurs (« fr-FR », `timeZone`, `toLocale…`). Tests unitaires sur le pack du Gabon et les packs fictifs. | —                                    |
| 2   | Vérifications              | Les cas limites : près de minuit, changement d'heure dans un pays fictif qui en a un, pack sans fuseau (erreur claire). Les tests de bout en bout et les captures des pages touchées. Le contrôle complet, et les poids de page inchangés.                                                                               | —                                    |
| 3   | Demande de fusion et bilan | Demande de fusion vers `main`, suivie jusqu'au vert ; bilan court.                                                                                                                                                                                                                                                       | Relire, puis **fusionner vous-même** |

La demande de Dependabot n° 15 (bibliothèque Anthropic 1.15.0, Supabase 2.120.0) attend le prochain passage de mises à jour. Les passages réels des agents attendent toujours la clé.

## Décisions du propriétaire (2026-12-10)

1. **Piste retenue** : heure et langue du pays.
2. **Écartés pour ce jalon** :
   - les mises à jour suivantes ;
   - l'accessibilité revue ;
   - la pause.
