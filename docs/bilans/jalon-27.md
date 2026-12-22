# Bilan du Jalon 27

**Dates** : 2026-11-30 → 2026-12-08 · **Branche** : `claude/gabon-education-platform-ldrr4p` · **Données** : fictives uniquement ; rien n'est déployé ni souscrit.

## 1. Objectif et résultat

Objectif (plan validé, ADR 0127) : que la règle du Jalon 20 (aucune version publiée depuis moins d'une semaine) s'applique d'elle-même. Puis traiter les demandes de Dependabot n° 10 et 11, et les amener dans `main` par une demande de fusion que vous fusionnez.

| Étape du plan                 | État      | Remarque                                                                                                                                                                                         |
| ----------------------------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1. Délai d'attente Dependabot | **Faite** | ADR 0128. Dependabot ne propose plus de version de moins de 7 jours ; test de cohérence.                                                                                                         |
| 2. Demandes n° 10 et 11       | **Faite** | ADR 0129. Toutes les versions appliquées une fois leur semaine passée ; pnpm refuse désormais les versions trop récentes, dépendances indirectes comprises ; faille de cross-spawn corrigée.     |
| 3. Demande de fusion et bilan | **Faite** | [Poppy540/Plateforme-ENSEIGNEMENT#14](https://github.com/Poppy540/Plateforme-ENSEIGNEMENT/pull/14), **fusionnée par vous** le 2026-12-08 (`965238d`) ; `main` vert ; branche repartie de `main`. |

## 2. Ce qui a changé

- **Dependabot attend 7 jours** avant de proposer une version, pour les paquets comme pour les actions GitHub (réglage `cooldown`).
- **pnpm n'installe aucune version de moins de 7 jours**, même parmi les dépendances indirectes (réglage `minimumReleaseAge`). Vite 8.4.0 avait sa semaine mais tirait trois sous-paquets plus récents, que personne ne voyait.
- **Mises à jour appliquées** : CodeQL 4.39.5, bibliothèque Anthropic 1.14.0, Playwright 1.65.1, Supabase 2.119.2, axe 4.14.1, types de Node.js 22.20.7 et de React 19.3.3, Vite 8.4.0, Vitest 5.1.2.
- **Faille critique de cross-spawn corrigée** (7.1.2). Elle ne touchait que Windows, et seulement l'outil de vérification du code. Vous aviez choisi une exception courte (D20) ; la correction avait sa semaine quand le travail a repris, donc aucune exception n'a été écrite.

## 3. Constats

- **Le conteneur de travail a été remplacé** pendant l'attente du 3 décembre. Les modifications pas encore enregistrées ont été perdues et refaites le 8 décembre. Désormais, chaque modification est enregistrée et envoyée dès qu'elle est vérifiée.
- **La reprise programmée du 3 décembre a bien eu lieu.**
- **Dependabot a remplacé les n° 10 et 11** par les n° 12 et 13, avec des versions plus récentes (Next.js 16.5.0, bibliothèque Anthropic 1.17.0, Vite 8.4.1…). Elles partent de `main`, où le délai d'attente n'est pas encore en place.
- **La bibliothèque Anthropic 1.14.0** n'ajoute que des fonctions d'administration ; rien ne change pour les agents. Les appels réels n'ont toujours pas été vérifiés : la clé manque.

## 4. Ce que vérifient les tests

| Série                         | Résultat                                                                    | Commande                 |
| ----------------------------- | --------------------------------------------------------------------------- | ------------------------ |
| Contrôle complet              | 11 / 11 après chaque étape (dernier : 2026-12-08)                           | `pnpm controler`         |
| GitHub                        | Vérifications et CodeQL verts sur le dernier commit de code                 | —                        |
| Batteries simulées des agents | Identiques ; seuls les cas non conformes connus du modèle simulé subsistent | `pnpm test:agents`       |
| Audit des dépendances         | Aucune faille bloquante                                                     | `pnpm audit:dependances` |

## 5. Coûts

| Poste                                           | Estimation | Statut                                                    |
| ----------------------------------------------- | ---------- | --------------------------------------------------------- |
| Passages réels complets de toutes les batteries | ~121 USD   | Non lancés : clé, relecture des skills et accord attendus |
| Dépenses du jalon                               | 0 USD      | —                                                         |

## 6. Décisions et actions attendues du propriétaire

**Nouveau** :

- **Après la fusion, le délai d'attente marche** : Dependabot a fermé de lui-même les n° 12 et 13. Il a ouvert à la place [Poppy540/Plateforme-ENSEIGNEMENT#15](https://github.com/Poppy540/Plateforme-ENSEIGNEMENT/pull/15), avec seulement deux versions qui ont leur semaine : bibliothèque Anthropic 1.15.0 et Supabase 2.120.0 (publiées le 30 novembre).
- **La n° 15 : ne pas la fusionner directement.** La bibliothèque Anthropic se relit comme une mise à jour d'agents (test de garde, batteries simulées) : elle sera traitée dans un prochain passage de mises à jour, avec les autres versions (Next.js 16.5.0…) une fois leur semaine passée.

Le reste est dans [Ce qui vous attend](../attentes-proprietaire.md), par urgence. D'abord : le juriste, la lettre de demande du curriculum, le premier référent, la relecture des deux skills, la clé API et l'accord sur le coût, les réglages de GitHub.
