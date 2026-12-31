# Revue de sécurité et de confidentialité — Jalons 25 à 31

**Date** : 2026-12-28 · **Jalon 32, étape 1** (ADR 0141) · **Corrections** : S25 à S31 appliquées le 2026-12-31 (étape 2, ADR 0142) · **Auteur** : Claude Code · **À relire par** : le propriétaire.

**Périmètre** : tout ce qui a changé depuis le début du Jalon 25 (commit `26c5c9e`), soit 52 commits et 75 fichiers de code, de flux GitHub ou de configuration :

- **application** : réglages d'affichage lus dans la table `pays` (`src/lib/serveur/affichage.ts`), formatage des dates (`src/lib/dates.ts`), sort des données et tableau de bord, bandeau hors ligne, page introuvable, préchargement des liens, titres d'onglet, erreurs reliées aux champs ;
- **base** : aucune migration depuis la 0051 (Jalon 24) ;
- **dépendances** : Next.js 16.5.3, bibliothèque Anthropic 1.14.0 → 1.23.0, Supabase, Playwright, Vite, actions GitHub en version 7 ;
- **dépôt public** :
  - flux `application.yml`, `codeql.yml`, `tests-agents.yml` et le nouveau `agents-dependances.yml` ;
  - délai de 7 jours pour Dependabot et pnpm ;
  - liste attendue des tests simulés des agents.

La grille est celle des revues des Jalons 5, 16 et 24.

**Méthode** :

- lecture du code modifié ;
- lecture du code de la bibliothèque Anthropic installée, pour la recherche d'identifiants ;
- audit des dépendances, avec le chemin de chaque faille ;
- vérification des réglages du dépôt (`pnpm verifier:depot`, lecture seule) ;
- recherche de secrets et de vrais numéros dans l'historique depuis le Jalon 25.

**Aucune donnée réelle, aucun secret lu.**

## 1. En bref

**Aucun constat critique, élevé ni moyen.** Les changements des Jalons 25 à 31 touchent surtout l'affichage et la chaîne d'intégration ; les règles des revues précédentes tiennent. La revue relève **2 constats faibles et 4 pour information**, tous corrigeables sans décision du propriétaire.

| Gravité     | Nombre | Constats                                                                                     |
| ----------- | ------ | -------------------------------------------------------------------------------------------- |
| Critique    | 0      | —                                                                                            |
| Élevé       | 0      | —                                                                                            |
| Moyen       | 0      | —                                                                                            |
| Faible      | 2      | S25 (la bibliothèque Anthropic cherche une autre clé si la nôtre manque), S26 (semver 6.3.1) |
| Information | 4      | S27 à S30                                                                                    |

Les trois réglages GitHub à faire par vous restent ouverts : ils sont déjà dans [Ce qui vous attend](../attentes-proprietaire.md) (§4).

## 2. Ce qui a été vérifié et tient

- **Application** :
  - aucune page ni action nouvelle ; les pages modifiées gardent leur contrôle d'accès côté serveur (`exigerAdministrateur()`, `exigerEleveActif()`…) en tête ;
  - `reglagesAffichage()` lit seulement le code, le fuseau, la langue et le statut des pays, au nom du **visiteur** : ce sont des données du pack, publiques. Une langue ou un fuseau invalides donnent une erreur claire, sans valeur sensible. Un échec n'est pas gardé en mémoire ;
  - les **titres d'onglet** sont fixes, sans prénom ni nom : un test de garde le vérifie sur toutes les pages (ADR 0139) ;
  - les noms des chapitres gardés hors ligne sont affichés comme du texte par React, jamais comme du HTML ;
  - la page introuvable utilise un lien simple vers `/`, sans paramètre ;
  - les messages d'erreur reliés aux champs (`aria-describedby`) sont ceux déjà affichés : rien de plus n'est révélé ;
  - en-têtes, politique de contenu et service worker inchangés depuis le Jalon 24.
- **Base** : aucune migration ; les garde-fous GF01 à GF03 tournent toujours à chaque contrôle.
- **Dépôt public** :
  - les 4 flux déclarent `contents: read` par défaut. Les actions sont épinglées par empreinte, aucune n'utilise `pull_request_target` ni `workflow_run`, et le checkout ne laisse pas de jeton sur le disque. La clé API n'est donnée qu'aux deux étapes du passage réel. Le test `flux-github.test.ts` le vérifie pour chaque flux, y compris le nouveau ;
  - le nouveau flux `agents-dependances.yml` tourne aussi sur les demandes de fusion, mais il n'a **ni secret ni mode réel**. pnpm n'y exécute aucun script d'installation non autorisé ;
  - les déclencheurs de dépendances n'ont pas été ajoutés à `tests-agents.yml`, dont le passage réel est payant (ADR 0140) ;
  - Dependabot et pnpm refusent toute version de moins de 7 jours, dépendances indirectes comprises (ADR 0128, 0129) ;
  - historique depuis le Jalon 25 : aucun fichier `.env`, aucune clé, aucune sauvegarde, aucun vrai numéro de téléphone.
- **Bibliothèque Anthropic 1.23** :
  - l'en-tête « beta » utilisé par les agents (`server-side-fallback-2026-07-01`) n'est pas retiré ;
  - les outils de fichiers et de commandes de la bibliothèque ne sont pas utilisés par la plateforme.

## 3. Constats

### S25 — La bibliothèque Anthropic cherche une autre clé si la nôtre manque · **faible**

**Où** : `src/lib/agents/modele.ts` (`new Anthropic()`), `src/lib/tests-agents/juge.ts` (même chose).

**Constat** : le client est créé sans clé explicite. Depuis ses versions récentes, la bibliothèque cherche alors des identifiants ailleurs que dans `ANTHROPIC_API_KEY` :

- un profil nommé par `ANTHROPIC_PROFILE` ;
- les fichiers de configuration et d'identifiants du compte qui fait tourner le serveur ;
- une fédération d'identité (`ANTHROPIC_IDENTITY_TOKEN…`).

Elle peut aussi écrire un jeton en cache sur le disque.

**Scénario** : sur un serveur où la clé du pilote manque mais où un autre compte Claude est configuré, par exemple celui d'un prestataire qui a testé dessus, les agents appelleraient le modèle avec ce compte. Les coûts et les données des élèves passeraient alors par un compte que le propriétaire ne contrôle pas, au lieu d'un arrêt net. `pnpm verifier:production` signale déjà l'absence de la clé, d'où la gravité faible.

**Correction (étape 2)** :

- passer explicitement `ANTHROPIC_API_KEY` au client : une clé passée dans le code devient le seul identifiant, et la recherche est coupée ;
- refuser de créer le client, avec un message clair, si la clé est absente ou vide ;
- ajouter un test de garde : aucun `new Anthropic()` sans clé explicite.

### S26 — semver 6.3.1 dans les dépendances de production · **faible**

**Où** : Next.js → styled-jsx → `@babel/core` → `semver` 6.3.1 (faille GHSA-rfgr-cjwv-66j6, modérée : calcul très long sur une plage de versions piégée).

**Constat** : la version vulnérable est dans l'arbre de production. Mais elle ne sert qu'à la construction des pages, jamais à lire une saisie d'élève : aucun scénario d'abus réaliste en service, d'où la gravité faible. La version corrigée 6.3.2 a été publiée le 2 novembre et respecte le délai de 7 jours.

**Correction (étape 2)** : imposer semver 6.3.2 (`overrides` de pnpm, comme pour zod), puis vérifier que l'audit ne la signale plus.

### Pour information (sans scénario d'abus réaliste)

| #   | Constat                                                                                                                                                                               | Suite                                                                                                  |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| S27 | Nouvelle faille minimatch (GHSA-c859-jr93-m5j4, modérée) dans ESLint seulement, comme celle déjà excusée : la correction (minimatch 11) casse ESLint 9.                               | L'écrire dans `exceptions-audit.json` avec la même raison et la même échéance (2027-01-31) (étape 2).  |
| S28 | Aucun flux ne fixe de durée maximale (`timeout-minutes`) : une tâche bloquée tournerait jusqu'à 6 heures. Cela gaspille des minutes de GitHub, sans risque pour les données.          | Fixer une durée par tâche, et un test qui l'exige (étape 2).                                           |
| S29 | La liste attendue des tests simulés (`tests/non-conformes-simulation.json`) peut être modifiée dans la même demande qu'une régression, et la masquer.                                 | Relecture de la demande par le propriétaire, qui fusionne. Le bilan nomme tout changement de la liste. |
| S30 | Si la variable `ANTHROPIC_BASE_URL` était posée sur le serveur, la bibliothèque enverrait les appels, clé comprise, à cette adresse. Il faut déjà contrôler le serveur pour la poser. | Adresse officielle fixée dans le code du client (étape 2 ; ADR 0142).                                  |

### Trouvé pendant les corrections

| #   | Constat                                                                                                                                                                                                                          | Suite                                                              |
| --- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| S31 | Nouvelle faille **élevée** de js-yaml (GHSA-2xrw-5p2q-h55j), publiée après la revue. js-yaml n'est utilisé que par ESLint ; la plateforme lit ses YAML avec `yaml`. L'audit rendait le contrôle complet rouge, sur `main` aussi. | Version 4.3.3 imposée, publiée le 6 décembre (étape 2 ; ADR 0142). |

## 4. Non vérifié

- **Réglages GitHub réservés à l'administrateur** :
  - `pnpm verifier:depot` montre trois réglages encore à faire : les mises à jour de sécurité Dependabot, le signalement privé des failles et la protection de `main`. Quatre commits récents portent aussi une adresse email publique ;
  - les alertes Dependabot, l'approbation des flux pour les contributeurs externes et les droits des collaborateurs ne sont visibles que par l'administrateur.

  Ces points sont déjà dans [Ce qui vous attend](../attentes-proprietaire.md), avec le guide `docs/securite/reglages-github.md`.

- **Le site déployé** : rien n'est déployé ; `pnpm verifier:site` sera à lancer sur l'adresse réelle.
- **Un test d'intrusion par un tiers** : après le déploiement, avec votre accord sur le coût.

## 5. Décisions du propriétaire

Aucune : les corrections ne changent ni une règle du pilote, ni un comportement visible, ni un coût.
