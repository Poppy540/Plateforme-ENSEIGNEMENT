# 0132 — Plan du Jalon 29 : mises à jour de décembre

- **Date** : 2026-12-22 · **Statut** : validé par le propriétaire

## Contexte

Après la fusion du Jalon 28, Dependabot propose deux demandes : la n° 19 (3 actions GitHub) et la n° 20 (8 mises à jour, dont Next.js 16.5.1 et la bibliothèque Anthropic 1.20.0). Le délai de 7 jours (ADR 0128 et 0129) s'applique déjà. Une mise à jour fusionnée sans vérification peut faire dépasser un budget de poids ou changer le comportement des agents.

## Décision

Plan `docs/plans/jalon-29.md` :

1. les actions et les mises à jour hors bibliothèque Anthropic, avec contrôle complet et poids des pages comparés ;
2. la bibliothèque Anthropic à part, comme une mise à jour des agents (garde de la version d'API, batteries simulées) ;
3. demande de fusion vers `main`, que le propriétaire fusionne, et bilan.

Écartés pour ce jalon : l'accessibilité revue, la pause.

## Conséquences

- `main` reste à jour sans que le propriétaire ait à juger seul les demandes de Dependabot.
- Aucun budget de poids n'est relevé sans sa décision (D21 si besoin).
