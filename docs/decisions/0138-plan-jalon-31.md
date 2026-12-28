# 0138 — Plan du Jalon 31 : accessibilité revue

- **Date** : 2026-12-28 · **Statut** : validé par le propriétaire

## Contexte

L'audit automatique d'accessibilité (axe-core, WCAG A et AA, ADR 0054) tourne depuis le Jalon 7 sans violation admise. Il ne vérifie qu'une partie des critères : clavier, focus, zoom et annonces au lecteur d'écran lui échappent. La revue a été écartée deux fois, aux Jalons 28 et 30.

## Décision

Plan `docs/plans/jalon-31.md` :

1. revue de ce que l'audit automatique ne voit pas, et des pages qu'il ne couvre pas, sur la norme WCAG 2.2 AA ;
2. corrections, audit étendu à toutes les pages, tests du parcours de l'élève au clavier et en écran étroit agrandi ;
3. entretien : demande n° 26 de Dependabot, tests des agents sur GitHub quand leur bibliothèque change ;
4. demande de fusion vers `main`, que le propriétaire fusionne, et bilan.

Écartée pour ce jalon : la pause.

## Conséquences

- Les régressions d'accessibilité les plus courantes seront arrêtées par les tests.
- Une revue par des personnes concernées reste à organiser pendant le pilote.
