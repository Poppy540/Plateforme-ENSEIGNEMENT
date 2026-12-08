# 0127 — Plan du Jalon 27 : mises à jour sûres

- **Date** : 2026-11-30 · **Statut** : validé par le propriétaire

## Contexte

Juste après la fusion du Jalon 26, Dependabot a ouvert deux demandes :

- la n° 10 met à jour CodeQL ;
- la n° 11 contient 8 correctifs.

Plusieurs de ces versions avaient moins d'une semaine. Or la règle du Jalon 20 en demande une : il faut laisser le temps de repérer une version retirée ou compromise. Dependabot ne connaît pas cette règle : c'est à nous de trier ses propositions à la main.

## Décision

Plan `docs/plans/jalon-27.md` :

1. Dependabot attend lui-même 7 jours avant de proposer une version (réglage `cooldown`), vérifié par un test ;
2. les demandes n° 10 et 11 sont traitées à partir du 2026-12-03, quand toutes leurs versions ont une semaine ;
3. demande de fusion vers `main`, que le propriétaire fusionne, et bilan.

Écartés pour ce jalon : les textes et heures du pays, l'accessibilité revue, la pause.

## Conséquences

- Les demandes de Dependabot n'arriveront plus qu'avec des versions qui respectent la règle.
- L'étape 2 ne peut pas commencer avant le 2026-12-03.
