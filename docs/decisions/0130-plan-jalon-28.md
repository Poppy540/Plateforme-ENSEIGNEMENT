# 0130 — Plan du Jalon 28 : heure et langue du pays

- **Date** : 2026-12-10 · **Statut** : validé par le propriétaire

## Contexte

Une vingtaine de pages (administration, espace du référent, rapport aux parents) affichent les dates en heure universelle et dans un format écrit dans le code (« fr-FR », `timeZone: "UTC"`). Cela contredit le principe du pack pays : ce qui dépend d'un pays vit dans `referentiels/<pays>/`. Au Gabon, toute heure affichée a une heure de retard. Le pack contient déjà `fuseau_horaire` et `langue_enseignement`, et la base suit déjà le fuseau du pays (ADR 0114).

## Décision

Plan `docs/plans/jalon-28.md` :

1. un seul module formate dates et heures à partir du pack du déploiement, et un test de garde empêche tout format écrit ailleurs ;
2. vérifications des cas limites, des tests de bout en bout et des poids de page ;
3. demande de fusion vers `main`, que le propriétaire fusionne, et bilan.

Écartés pour ce jalon : les mises à jour suivantes, l'accessibilité revue, la pause.

## Conséquences

- Un nouveau pays n'aura rien à changer dans le code pour ses heures et ses dates.
- Les dates restent stockées en heure universelle ; seul l'affichage change.
