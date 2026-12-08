# 0129 — pnpm n'installe aucune version de moins de 7 jours ; faille de cross-spawn (D20)

- **Date** : 2026-12-08 · **Statut** : appliqué (Jalon 27, étape 2)

## Contexte

Le 3 décembre, j'ai appliqué les mises à jour des demandes de Dependabot n° 10 et 11, toutes publiées depuis au moins une semaine. Deux constats en sont sortis.

1. **Les dépendances indirectes échappaient à la règle.** Vite 8.4.0 avait sa semaine, mais tirait des sous-paquets plus récents : rolldown 1.3.4, postcss 8.5.34 et source-map-js 1.3.0. Ni Dependabot (ADR 0128) ni la vérification manuelle des paquets directs ne les voyaient.
2. **Une faille critique venait d'être publiée** dans cross-spawn 7.0.6 (GHSA-ghv9-86vm-4v8m). C'est une injection de commande, sous Windows seulement, quand un programme lance un fichier batch. Ce paquet ne sert qu'à ESLint : il n'est ni dans le paquet de déploiement ni sur le serveur, qui tourne sous Linux comme GitHub. La correction (7.1.0 à 7.1.2) datait des 28 et 29 novembre.

## Décision

1. **`minimumReleaseAge: 10080`** (7 jours, en minutes) dans `application/pnpm-workspace.yaml`. pnpm refuse alors toute version trop récente, dépendances indirectes comprises, et choisit la plus récente qui a sa semaine dans la plage demandée.
2. **Aucune exception** (`minimumReleaseAgeExclude`) sans décision du propriétaire. Un test le vérifie, avec la durée de 7 jours.
3. **D20 — cross-spawn** : le propriétaire a choisi une exception courte, le temps que la correction ait sa semaine. Le travail a repris le 8 décembre, après un remplacement du conteneur de travail ; la correction avait alors sa semaine. Elle a donc été appliquée directement (cross-spawn 7.1.2) et **l'exception n'a pas eu besoin d'être écrite**.
4. Les versions appliquées : CodeQL 4.39.5, bibliothèque Anthropic 1.14.0, axe 4.14.1, types de Node.js 22.20.7, types de React 19.3.3, Vite 8.4.0, Vitest 5.1.2, avec leurs sous-paquets (tous publiés avant le 1er décembre).

## Vérifications

- La bibliothèque Anthropic 1.14.0 n'ajoute que des fonctions d'administration (Google Cloud, conformité) : rien qui touche les agents. Le test de garde passe ; les batteries simulées des huit agents sont identiques (seuls les cas non conformes connus du modèle simulé).
- Contrôle rapide 6 / 6, audit des dépendances sans faille bloquante.

## Conséquences

- La règle du Jalon 20 est appliquée à trois niveaux :
  - Dependabot ne propose rien de trop récent (ADR 0128) ;
  - pnpm n'installe rien de trop récent, même indirectement (cette décision) ;
  - l'audit signale les failles connues.
- Si une faille grave n'est corrigée que par une version du jour, il faudra une exception écrite, décidée avec le propriétaire, dans `minimumReleaseAgeExclude`. Le test échouera tant qu'elle restera.
