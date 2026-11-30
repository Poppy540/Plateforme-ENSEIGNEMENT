# 0125 — TypeScript 6 et types de Node.js alignés sur Node 22

- **Date** : 2026-11-30 · **Statut** : appliqué (Jalon 26, étape 2)

## Contexte

Dependabot proposait deux mises à jour majeures :

- TypeScript 5.9 → 6.0.3 (demande n° 6) ;
- les types de Node.js 20 → 26 (n° 7).

Or la plateforme tourne sous **Node.js 22**, dans les flux GitHub comme sur le serveur. Des types plus récents que le moteur laisseraient écrire, sans erreur, des appels à des fonctions qui n'existent pas encore en Node 22 ; des types plus anciens (20) en cachent qui existent.

## Décision

1. **TypeScript 6.0.3** (publié en avril 2026). Aucune modification du code n'a été nécessaire. L'analyseur d'ESLint (typescript-eslint 8.71) le prend officiellement en charge.
2. **Types de Node.js 22.20.5**, la dernière version de la série 22 publiée depuis au moins une semaine (les 22.20.6 et 22.20.7 n'avaient que 5 jours). Pas la version 26.
3. **Dependabot ne propose plus de version majeure des types de Node.js** : ils suivent le moteur. Un test vérifie que la version de Node des flux (22) et celle des types restent les mêmes, et que la règle Dependabot est en place.

## Conséquences

- Le jour où la plateforme passera à un Node.js plus récent, les flux, le serveur et les types changeront ensemble ; le test le rappelle.
- Les demandes de Dependabot n° 6 et n° 7 deviennent inutiles une fois ces versions dans `main`. La n° 7 (types 26) ne doit pas être fusionnée.
