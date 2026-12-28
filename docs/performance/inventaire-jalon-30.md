# Inventaire du poids des pages élèves (Jalon 30, étape 1)

**Date** : 2026-12-22 · **Version** : Next.js 16.5.1, React 19.3.1 · **Mesure** : construction de production, analyseur de Next.js (`pnpm exec next analyze --output`), fichiers compressés comme le serveur les envoie.

Budget des pages vues par les élèves, les parents et les visiteurs : **160 Ko** au premier chargement (ADR 0099). Les plus lourdes, `/aide` et la leçon, pèsent **158 Ko**.

> **Correctif après mesure (étape 2, ADR 0136).** Cet inventaire a lu les fichiers annoncés par la construction (`route-bundle-stats.json`). Le navigateur ne télécharge pas toujours ces fichiers : la mesure réelle, dans le navigateur, fait foi.
>
> - **A** ne gagne que sur les pages qui n'utilisent pas `Link` elles-mêmes : environ 4 Ko sur `/hors-ligne` et les trois pages des parents. Sur les autres pages, le doublon n'était pas réellement téléchargé.
> - **B** gagne bien 2 Ko par lien.
> - **C** ne gagne rien : les éléments de la page d'erreur de Next.js restent dans le fichier de React.
>
> Résultats chiffrés : ADR 0136.

## 1. De quoi est fait le poids d'une page

Exemple : la leçon (`/catalogue/<unité>/<chapitre>`), 158 Ko.

| Part                                             | Ko compressés | Part du total | Réductible ?                         |
| ------------------------------------------------ | ------------- | ------------- | ------------------------------------ |
| React et React DOM                               | ~70           | 44 %          | Non : c'est le moteur de l'interface |
| Routeur et composants de Next.js                 | ~60           | 38 %          | Non, sauf les deux points ci-dessous |
| Chargeur de Turbopack                            | 4,5           | 3 %           | Non                                  |
| Code `Link` envoyé **deux fois**                 | ~3,2          | 2 %           | **Oui** (allègement A)               |
| Page d'erreur générale fournie par Next.js       | ~1,9          | 1 %           | **En partie** (allègement C)         |
| Code de la plateforme (hors ligne, leçon, dates) | ~4,5          | 3 %           | Peu : chaque morceau sert            |
| Page elle-même (HTML) et style                   | ~6            | 4 %           | Non                                  |
| Pages liées préchargées (« données »)            | ~4,3          | 3 %           | **Oui** (allègement B)               |

**Le JavaScript du cadre fait plus de 90 % du poids.** Le code propre à la plateforme ne pèse qu'environ 12 Ko pour l'ensemble des pages élèves, soit 2 à 5 Ko par page. Il n'y a donc pas de gros gain à attendre de notre code : les gains viennent de la façon dont le cadre est découpé et chargé.

## 2. Allègements possibles

| #   | Allègement                                                                                                                                                                                                                                                                                                                                          | Gain par page     | Pages concernées                                                                                          | Risque                                                                                                                         |
| --- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------- | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| A   | **Doublon de `Link`.** Le code des liens (5 modules de Next.js) est envoyé dans deux fichiers à la fois : celui commun à toutes les pages et celui de la page. Pistes : revoir ce qui l'importe au niveau de la racine (page « introuvable »), ou régler le découpage de Turbopack (`experimental.turbopackChunking`, option encore expérimentale). | ~3 Ko             | 12 sur 18 (accueil, connexion, inscription, aide, espace, plan, mes données, questionnaire, leçon, quiz…) | Faible si la piste « racine » suffit ; un réglage expérimental peut changer à chaque version de Next.js (à éviter si possible) |
| B   | **Préchargement des liens de retour.** « ← Retour », « ← Chapitres », « ← Mon espace » téléchargent d'avance une page que l'élève vient souvent de quitter, et que le bouton « précédent » du téléphone ressert de toute façon. Même règle que les ADR 0124 et 0133.                                                                                | ~2 Ko par lien    | aide, catalogue, unité, leçon, quiz, plan…                                                                | Faible : le retour par le lien prend un aller-retour de plus                                                                   |
| C   | **Page d'erreur générale.** Next.js charge sur chaque page sa propre page d'erreur générale, avec icône et styles. Une page d'erreur de la plateforme, plus simple et en français, la remplace.                                                                                                                                                     | ~1 Ko (à mesurer) | toutes                                                                                                    | Faible ; la page d'erreur s'affiche aussi en français (gain pour l'élève)                                                      |
| —   | React, React DOM, routeur de Next.js                                                                                                                                                                                                                                                                                                                | —                 | —                                                                                                         | Non touchés : les remplacer reviendrait à changer de cadre                                                                     |
| —   | Bandeau hors ligne et formats de date (1,6 Ko sur 11 pages)                                                                                                                                                                                                                                                                                         | —                 | —                                                                                                         | Gardés : le bandeau doit être là **avant** la coupure du réseau, il ne peut pas être chargé à la demande                       |

**Gain attendu** : environ 4 à 6 Ko sur les pages les plus lourdes, par exemple `/aide` de 158 à environ 152 Ko, soit la place de deux ou trois mises à jour de Next.js. Ce n'est pas un gros gain : il faudra garder la même discipline à chaque mise à jour.

## 3. Pages élèves, parents et visiteurs (mesure du Jalon 29)

| Page                      | Total / 160 Ko | Doublon `Link` | Préchargements   |
| ------------------------- | -------------- | -------------- | ---------------- |
| `/aide`                   | 158            | oui            | 6,8 Ko           |
| leçon                     | 158            | oui            | 4,3 Ko           |
| `/catalogue`              | 156            | non            | 4,2 Ko           |
| `/espace`                 | 155            | oui            | ~3 Ko (ADR 0133) |
| quiz                      | 155            | oui            | 2,2 Ko           |
| `/espace/plan`            | 155            | oui            | 2,0 Ko           |
| `/inscription`            | 155            | oui            | 4,1 Ko           |
| `/`                       | 154            | oui            | 4,1 Ko           |
| `/espace/mes-donnees`     | 154            | oui            | 2,0 Ko           |
| `/connexion`              | 153            | oui            | 2,0 Ko           |
| unité du catalogue        | 153            | non            | 2,1 Ko           |
| `/hors-ligne`             | 151            | non            | —                |
| `/connexion/code`         | 151            | oui            | 2,0 Ko           |
| `/espace/questionnaire`   | 151            | oui            | 2,0 Ko           |
| `/parent/rapport`         | 151            | non            | —                |
| `/parent/rapports/accord` | 149            | non            | —                |
| `/parent/confirmer`       | 149            | non            | —                |

## 4. Suite (étape 2)

Appliquer A, B et C dans cet ordre, en mesurant chacun séparément. Pour A, essayer d'abord la piste qui ne touche pas au réglage expérimental. Ensuite, comparer les 41 pages avant et après, puis lancer le contrôle complet. Aucun budget n'est relevé.
