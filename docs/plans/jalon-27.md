# Plan du Jalon 27 — mises à jour sûres

**Statut** : validé par le propriétaire le 2026-11-30 (piste choisie, ADR 0127). Étape 1 faite (ADR 0128) : délai d'attente de 7 jours pour Dependabot (paquets et actions), test dans `flux-github.test.ts`. Étape 2 faite (ADR 0129) : Playwright 1.65.1 et Supabase 2.119.2 le 2026-11-30, puis le 2026-12-08 CodeQL 4.39.5, bibliothèque Anthropic 1.14.0, axe 4.14.1, types de Node.js 22.20.7 et de React 19.3.3, Vite 8.4.0, Vitest 5.1.2 ; pnpm refuse les versions de moins de 7 jours, dépendances indirectes comprises ; faille de cross-spawn corrigée (7.1.2, D20) ; batteries simulées inchangées. Étape 3 faite : bilan `docs/bilans/jalon-27.md` ; demande n° 14 fusionnée par le propriétaire le 2026-12-08 (`965238d`), `main` vert. **Jalon terminé.**

**Objectif** : que Dependabot respecte de lui-même la règle du Jalon 20 (aucune version publiée depuis moins d'une semaine). Puis traiter ses deux demandes ouvertes après la fusion du Jalon 26, une fois leurs versions assez anciennes, et les amener dans `main`.

| Demande                                                                                            | Contenu                                                                                                                                                                  | Version la plus récente                                               |
| -------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------- |
| [Poppy540/Plateforme-ENSEIGNEMENT#10](https://github.com/Poppy540/Plateforme-ENSEIGNEMENT/pull/10) | CodeQL 4.39.3 → 4.39.5                                                                                                                                                   | à vérifier                                                            |
| [Poppy540/Plateforme-ENSEIGNEMENT#11](https://github.com/Poppy540/Plateforme-ENSEIGNEMENT/pull/11) | 8 correctifs : bibliothèque Anthropic 1.14.0, Supabase 2.119.2, axe 4.14.1, Playwright 1.65.1, types de Node.js 22.20.7, types de React 19.3.3, Vite 8.4.0, Vitest 5.1.2 | Vite 8.4.0, publiée le 2026-11-26 : utilisable à partir du 2026-12-03 |

**Règles** :

- Seulement des versions publiées depuis au moins une semaine.
- Aucun budget de poids n'est relevé sans décision du propriétaire.
- Aucun appel réel à l'API sans la clé et l'accord sur le coût.
- Claude Code ne fusionne aucune demande, ni la sienne ni celles de Dependabot.

## Étapes (dans cet ordre)

| #   | Étape                      | Contenu                                                                                                                                                                                                                                                                                  | Besoin du propriétaire               |
| --- | -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------ |
| 0   | Plan                       | Ce plan, l'ADR 0127 et `memory.md`.                                                                                                                                                                                                                                                      | Validation (faite)                   |
| 1   | Délai d'attente Dependabot | Réglage `cooldown` de 7 jours dans `.github/dependabot.yml`, pour les paquets comme pour les actions. Test de cohérence dans `flux-github.test.ts`. Documentation de la règle.                                                                                                           | —                                    |
| 2   | Demandes n° 10 et 11       | À partir du 2026-12-03 : chaque version vérifiée (date, notes de version), appliquée sur la branche de travail, contrôle complet. Une version encore trop récente attend. La bibliothèque Anthropic 1.14.0 est relue comme une mise à jour d'agents (test de garde, batteries simulées). | —                                    |
| 3   | Demande de fusion et bilan | Demande de fusion vers `main`, suivie jusqu'au vert ; bilan court.                                                                                                                                                                                                                       | Relire, puis **fusionner vous-même** |

Les passages réels des agents (Jalon 26, étape 4) restent en attente de la clé ; ils s'insèrent dès qu'elle arrive.

## Décisions du propriétaire (2026-11-30)

1. **Piste retenue** : mises à jour sûres.
2. **Écartés pour ce jalon** :
   - les textes et heures du pays ;
   - l'accessibilité revue ;
   - la pause.
