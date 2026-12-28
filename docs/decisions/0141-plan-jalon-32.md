# 0141 — Plan du Jalon 32 : revue de sécurité des Jalons 25 à 31

- **Date** : 2026-12-28 · **Statut** : validé par le propriétaire

## Contexte

La dernière revue de sécurité (Jalon 24, `docs/securite/revue-jalon-24.md`) couvrait les Jalons 16 à 23. Depuis, sept jalons ont modifié l'application, la chaîne d'intégration et les dépendances, sans nouvelle migration de base.

## Décision

Plan `docs/plans/jalon-32.md` :

1. revue consignée dans `docs/securite/revue-jalon-32.md` ;
2. corrections, chacune avec un test, et garde-fous étendus ;
3. décisions du propriétaire, seulement si un constat touche une règle, un comportement visible ou un coût ;
4. demande de fusion vers `main`, que le propriétaire fusionne, et bilan.

Écartés pour ce jalon : le comparatif d'hébergement, la pause.

## Conséquences

- La plateforme arrive au pilote avec une revue de sécurité à jour.
- Le test d'intrusion par un tiers reste prévu après le déploiement, sur accord du coût.
