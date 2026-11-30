# Bilan du Jalon 26

**Dates** : 2026-11-19 → 2026-11-30 · **Branche** : `claude/gabon-education-platform-ldrr4p` · **Données** : fictives uniquement ; rien n'est déployé ni souscrit.

## 1. Objectif et résultat

Objectif (plan validé, ADR 0123) : traiter les cinq demandes de mise à jour ouvertes par Dependabot après la fusion dans `main`, chacune vérifiée, puis les amener dans `main` par une demande de fusion que vous fusionnez.

| Étape du plan                       | État           | Remarque                                                                                                                      |
| ----------------------------------- | -------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| 1. Mises à jour mineures et actions | **Faite**      | ADR 0124. Pages trop lourdes sur GitHub allégées sans relever aucun budget ; défaut d'accessibilité corrigé.                  |
| 2. TypeScript 6 et types de Node.js | **Faite**      | ADR 0125. TypeScript 6.0.3 sans modification ; types de Node.js alignés sur Node 22, pas 26.                                  |
| 3. Bibliothèque Anthropic 1.x       | **Faite**      | ADR 0126. Version 1.13.0, version d'API 2026-10-21, sans modification du code ; **appel réel à confirmer à la première clé**. |
| 4. Passages réels des agents        | **En attente** | Clé API, relecture des deux skills, accord sur le coût (~121 USD).                                                            |
| 5. Demande de fusion et bilan       | **En cours**   | Ce bilan ; demande de fusion vers `main` ouverte avec ce document, suivie jusqu'au vert. **À fusionner par vous.**            |

## 2. Ce qui a changé

- **Actions GitHub** fixées aux empreintes proposées par Dependabot (demande n° 3) : fin de l'avertissement sur les actions en Node.js 20.
- **Huit mises à jour mineures** (demande n° 4) : React 19.3.1, Supabase 2.119.0, Playwright 1.65.0, Vitest, Prettier, axe 4.14.0, etc.
- **Pages chargées de liens** (administration, espace du référent, liens de prérequis) : Next.js préchargeait toutes les pages liées, ce qui faisait dépasser les budgets de poids sur GitHub. Ce préchargement est coupé sur ces trois pages. **Aucun budget n'a été relevé.**
- **Accessibilité** : axe 4.14 a relevé que le nom annoncé de deux boutons ne commençait pas par leur texte visible. Corrigé.
- **TypeScript 6.0.3** (demande n° 6), sans modification du code.
- **Types de Node.js 22.20.5** au lieu de 26 (demande n° 7) : ils suivent la version de Node.js réellement utilisée. Dependabot ne propose plus de version majeure de ces types ; un test vérifie la cohérence.
- **Bibliothèque Anthropic 1.13.0** (demande n° 5). Elle utilise une nouvelle version de l'API, qui refuse certains paramètres et formats. La plateforme n'en utilise aucun ; un test empêche de les réintroduire.

## 3. Constats

- **Le poids des pages variait selon la vitesse de la machine** : les préchargements de liens arrivaient plus ou moins tôt. Le message d'échec du test de poids détaille maintenant le poids par type de fichier, ce qui a permis de trouver la cause.
- **Playwright 1.65 attend un navigateur plus récent que celui de cet environnement de travail.** En local, les tests de bout en bout se lancent avec `CHEMIN_CHROMIUM=/opt/pw-browsers/chromium` ; GitHub installe le sien.
- **Les tests verts ne prouvent pas que les appels réels aux agents marchent.** Aucun agent n'a encore appelé l'API pour de vrai. Le premier passage réel commencera par un appel minimal (de l'ordre du centime) pour confirmer la nouvelle bibliothèque.

## 4. Ce que vérifient les tests

| Série                         | Résultat                                                                                                       | Commande           |
| ----------------------------- | -------------------------------------------------------------------------------------------------------------- | ------------------ |
| Contrôle complet              | 11 / 11 après chaque étape (dernier : 2026-11-30)                                                              | `pnpm controler`   |
| GitHub                        | Vérifications, CodeQL et tests des agents verts sur le dernier commit de chaque étape                          | —                  |
| Batteries simulées des agents | Identiques avant et après la bibliothèque 1.x ; seuls les cas non conformes connus du modèle simulé subsistent | `pnpm test:agents` |

## 5. Coûts

| Poste                                           | Estimation | Statut                                                    |
| ----------------------------------------------- | ---------- | --------------------------------------------------------- |
| Passages réels complets de toutes les batteries | ~121 USD   | Non lancés : clé, relecture des skills et accord attendus |
| Dépenses du jalon                               | 0 USD      | —                                                         |

## 6. Décisions et actions attendues du propriétaire

**Nouveau** :

- **Relire puis fusionner vous-même la demande de fusion du Jalon 26.**
- **Les demandes de Dependabot**, une fois la fusion faite :
  - les n° 3 à 6 deviennent inutiles ; Dependabot devrait les fermer de lui-même, sinon fermez-les ;
  - **la n° 7 (types de Node.js 26) ne doit pas être fusionnée** ; fermez-la.

Le reste est dans [Ce qui vous attend](../attentes-proprietaire.md), par urgence. D'abord : le juriste, la lettre de demande du curriculum, le premier référent, la relecture des deux skills, la clé API et l'accord sur le coût, les réglages de GitHub.
