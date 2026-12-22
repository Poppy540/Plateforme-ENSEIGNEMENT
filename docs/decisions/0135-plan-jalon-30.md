# 0135 — Plan du Jalon 30 : pages élèves plus légères

- **Date** : 2026-12-22 · **Statut** : validé par le propriétaire

## Contexte

Après le Jalon 29, les pages élèves les plus lourdes pèsent 158 Ko pour un budget de 160 Ko (ADR 0099). Chaque version de Next.js ajoute un peu de JavaScript : +2 Ko au Jalon 29, et `/espace` a dû être allégée pour rester dans son budget (ADR 0133). Dependabot propose déjà Next.js 16.5.2 (demande n° 23).

## Décision

Plan `docs/plans/jalon-30.md` :

1. inventaire chiffré de ce qui pèse dans les pages élèves ;
2. allègements sans perte de fonction, avec poids comparés avant / après (décision D21 si le gain ne suffit pas) ;
3. mises à jour suivantes de Dependabot (n° 22 et 23) ;
4. demande de fusion vers `main`, que le propriétaire fusionne, et bilan.

Écartés pour ce jalon : l'accessibilité revue, la pause.

## Conséquences

- Les prochaines mises à jour du cadre pourront passer sans relever de budget.
- Le budget de 160 Ko reste la règle pour les élèves, les parents et les visiteurs.
