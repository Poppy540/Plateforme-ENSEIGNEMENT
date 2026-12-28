# Bilan du Jalon 30

**Dates** : 2026-12-22 → 2026-12-28 · **Branche** : `claude/gabon-education-platform-ldrr4p` · **Données** : fictives uniquement ; rien n'est déployé ni souscrit.

## 1. Objectif et résultat

Objectif (plan validé, ADR 0135) :

- regagner de la marge sous le budget de 160 Ko des pages élèves, sans retirer aucune fonction ;
- intégrer les mises à jour suivantes de Dependabot ;
- amener le tout dans `main` par une demande de fusion que vous fusionnez.

| Étape du plan                 | État      | Remarque                                                                                                                                                                                         |
| ----------------------------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1. Ce qui pèse                | **Faite** | Inventaire `docs/performance/inventaire-jalon-30.md`, corrigé après mesure à l'étape 2.                                                                                                          |
| 2. Allègements                | **Faite** | ADR 0136. Pages élèves −2 à −7 Ko ; la plus lourde 158 → 156 Ko. Aucun budget relevé.                                                                                                            |
| 3. Mises à jour suivantes     | **Faite** | ADR 0137. CodeQL 4.39.7, Next.js 16.5.3, bibliothèque Anthropic 1.23.0 et 4 autres ; poids inchangés.                                                                                            |
| 4. Demande de fusion et bilan | **Faite** | [Poppy540/Plateforme-ENSEIGNEMENT#25](https://github.com/Poppy540/Plateforme-ENSEIGNEMENT/pull/25), **fusionnée par vous** le 2026-12-28 (`5185119`) ; `main` vert ; branche repartie de `main`. |

## 2. Ce qui a changé

- **Les pages élèves sont plus légères**, de 2 à 7 Ko selon la page. `/aide` passe de 158 à 151 Ko ; les pages des parents et la page hors ligne perdent 4 Ko.
- **Seules les actions principales téléchargent leur page à l'avance** : Se connecter, Mes cours, Mon plan de révision, Quiz du chapitre. Les liens de retour et les liens secondaires (Aide, Changer de numéro…) chargent leur page au clic. Le bouton « précédent » du téléphone reste instantané.
- **La page « introuvable »** utilise un lien simple : le code des liens de Next.js n'est plus envoyé aux pages qui n'en ont pas besoin. Un test empêche d'y revenir.
- **Mises à jour** : CodeQL 4.39.7, Next.js 16.5.3, bibliothèque Anthropic 1.23.0, Playwright 1.66.1, types de React 19.3.4, eslint-config-next 16.5.3, Vite 8.4.4.

## 3. Constats

- **Le cadre fait plus de 90 % du poids** : React et Next.js pèsent environ 135 Ko par page, et le code propre à la plateforme seulement 2 à 5 Ko. Les gains possibles sans changer de cadre sont donc faibles.
- **Le gain obtenu est plus faible que prévu** : 2 Ko sur la page la plus lourde, au lieu des 4 à 6 Ko annoncés à l'étape 1. L'inventaire lisait les statistiques de la construction, qui annonçaient un doublon que le navigateur ne téléchargeait pas vraiment. **Pour juger un allègement, seule la mesure dans le navigateur fait foi.**
- **Deux pistes ont été essayées puis écartées** :
  - remplacer la page d'erreur générale de Next.js : gain nul ;
  - un réglage expérimental du découpage de Turbopack : il gagnait moins, ajoutait des fichiers à télécharger et peut changer à chaque version.
- **Marge actuelle** : la leçon est à 156 Ko, `/espace` à 155 Ko, toutes les autres pages élèves à 154 Ko ou moins. Next.js 16.5.3 n'a rien ajouté. Une prochaine hausse du cadre se surveillera d'abord sur ces deux pages.
- **Bibliothèque Anthropic** : la 1.22 corrige le décompte des jetons dans le mode de repli qu'utilisent les agents ; les coûts relevés lors des passages réels seront plus justes.

## 4. Ce que vérifient les tests

| Série             | Résultat                                                                          | Commande           |
| ----------------- | --------------------------------------------------------------------------------- | ------------------ |
| Contrôle complet  | 11 / 11 après les étapes 2 et 3 ; contrôle rapide 6 / 6 après chaque modification | `pnpm controler`   |
| Poids             | Toutes les pages dans leur budget ; pages élèves de 145 à 156 Ko sur 160          | `pnpm test:e2e`    |
| Garde             | La page introuvable de la racine n'importe pas le composant de liens de Next.js   | `pnpm test`        |
| Agents, sans coût | Identiques ; seuls restent non conformes les scénarios connus de la simulation    | `pnpm test:agents` |
| GitHub            | Vérifications et analyse vertes sur les commits des étapes 2 et 3                 | —                  |

## 5. Coûts

| Poste                                           | Estimation | Statut                                                    |
| ----------------------------------------------- | ---------- | --------------------------------------------------------- |
| Passages réels complets de toutes les batteries | ~121 USD   | Non lancés : clé, relecture des skills et accord attendus |
| Dépenses du jalon                               | 0 USD      | —                                                         |

## 6. Décisions et actions attendues du propriétaire

**Nouveau** :

- **Demande de Dependabot : ne pas la fusionner directement.** Les n° 22 et 24 sont fermées. Dependabot a déjà ouvert [Poppy540/Plateforme-ENSEIGNEMENT#26](https://github.com/Poppy540/Plateforme-ENSEIGNEMENT/pull/26) (Vite 8.4.5, un correctif). Elle sera traitée au prochain passage de mises à jour.

Le reste est dans [Ce qui vous attend](../attentes-proprietaire.md), par urgence. D'abord : le juriste, la lettre de demande du curriculum, le premier référent, la relecture des deux skills, la clé API et l'accord sur le coût, les réglages de GitHub.
