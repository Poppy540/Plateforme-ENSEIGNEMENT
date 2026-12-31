# memory.md — mémoire de travail

À relire au début de chaque session, à mettre à jour à la fin. **Jamais de secret ni de donnée d'élève, de parent ou de candidat ici.** Version courte, avec les rubriques demandées par le prompt du propriétaire (décisions validées avec date, hypothèses à vérifier, questions ouvertes, état d'avancement, prochaine étape) ; le détail complet et daté de tout ce qui précède le 2026-11-12 est dans [`docs/historique.md`](docs/historique.md), ce qui attend le propriétaire dans [`docs/attentes-proprietaire.md`](docs/attentes-proprietaire.md).

## Méthode de travail avec le propriétaire

- Il choisit la suite par « oui, propose le plan de la suite » : je propose des pistes (AskUserQuestion, une recommandée), puis j'écris le plan, son ADR et cette page, je commite et je pousse. Chaque étape ne commence que sur « oui, commence l'étape 1 » ou « oui, continue avec l'étape N ».
- Une décision du propriétaire (D1, D2…) se présente avec AskUserQuestion et une recommandation ; elle est appliquée puis écrite dans un ADR.
- **Comptes rendus uniquement en français**, messages intermédiaires compris (demande du propriétaire). S'il dit d'arrêter, j'arrête.
- Petits commits en français, terminés par les lignes `Co-Authored-By` et `Claude-Session` ; `git push -u origin claude/gabon-education-platform-ldrr4p` ; aucune demande de fusion sans demande explicite.
- Avant chaque envoi qui touche l'application : `pnpm controler` (au moins `--rapide`), puis vérifier le passage GitHub Actions (API publique par `curl`, ou les outils GitHub).
- Bilans avec captures Playwright (`pnpm demo:captures tests/demo/<fichier>`), compressées par `bash scripts/compresser-captures.sh`.

## Règles qui ne bougent pas

- Droits de Claude Code : `CLAUDE.md`, §5.3. Jamais lire, afficher, copier ni commiter une valeur de secret ; la clé API vient de `ANTHROPIC_API_KEY`, posée par le propriétaire. Rien déployé, dépensé ou souscrit sans son accord explicite.
- Données fictives seulement (numéros `+999 …`, pays fictifs `zz`, `yy`, `qq`). Aucun prompt d'agent réécrit sans accord.
- Rien de propre à un pays dans le code : un test de garde cherche les noms de pays, d'examens, de classes et d'institutions dans `src/`, `supabase/migrations/` et `scripts/`.
- Chaque donnée d'un pack a sa ligne dans `SOURCES.md` ; rien n'est inventé : sans source, la donnée reste vide et « manquant ».

## Décisions validées

Principes en vigueur (toutes les décisions datées : `docs/historique.md`, « Décisions validées (par date) ») :

| Date       | Décision                                                                                                                     |
| ---------- | ---------------------------------------------------------------------------------------------------------------------------- |
| 2026-10-04 | Stack Next.js PWA + TypeScript, Supabase (Postgres, RLS, un rôle par agent), Cloudflare Stream ; code et données en français |
| 2026-10-04 | Pack pays pour tout ce qui dépend d'un pays ; une unité = (référentiel, niveau, séries, matière) ; pilote gratuit            |
| 2026-10-04 | Un humain (référent) valide tout contenu avant les élèves ; le Recruteur n'envoie qu'après approbation enregistrée           |
| 2026-10-26 | L'enseignant de la classe ne voit que des chiffres d'ensemble, jamais rien sous 5 élèves (ADR 0063)                          |
| 2026-11-10 | Un déploiement sert un pays : paquet par pays, fuseau de la base = fuseau du pays (ADR 0114)                                 |

Décisions du propriétaire (D1 à D18) :

| Date       | Décision | Contenu                                                                                                                                                                                            | ADR  |
| ---------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---- |
| 2026-10-21 | D1 à D9  | Revue de sécurité : API de données fermée, résumés après suppression, purge étendue, sel d'opposition, indicatifs du pack, sessions révocables, approbations par famille, CSP, documents officiels | 0049 |
| 2026-10-30 | D10 c    | Capacité de chaque classe, alerte quand elle est pleine                                                                                                                                            | 0093 |
| 2026-10-30 | D11 a    | Chiffres de l'enseignant à jour à chaque lecture (gel hebdomadaire si le juriste le demande)                                                                                                       | 0093 |
| 2026-10-30 | D12 a    | Sauvegardes chiffrées avec `age`, clé privée hors du serveur                                                                                                                                       | 0093 |
| 2026-10-30 | D13 a    | La preuve de la condition 6 comprend le `CONTROLE.md` du paquet (« contrôle complet réussi »)                                                                                                      | 0097 |
| 2026-11-02 | D14 b    | Hors ligne étendu : Mes cours, matière, plan, corrections ; jamais un quiz à faire ; copies effacées après 7 jours                                                                                 | 0101 |
| 2026-11-02 | D15 a    | « Commencé » noté par la plateforme à l'ouverture de la leçon ou au quiz                                                                                                                           | 0103 |
| 2026-11-09 | D16 a    | Obtenir le curriculum de Maths 3e ; pack prêt pour des compétences, rien ajouté en attendant                                                                                                       | 0109 |
| 2026-11-19 | Jalon 26 | Mises à jour proposées par Dependabot (fait sauf passages réels ; aucun budget relevé)                                                                                                             | 0123 |
| 2026-12-28 | Jalon 32 | Revue de sécurité des Jalons 25 à 31 (plan en cours)                                                                                                                                               | 0141 |
| 2026-12-28 | Jalon 31 | Accessibilité revue : ce que l'audit automatique ne voit pas, corrections et tests, entretien (terminé, demande n° 27 fusionnée)                                                                   | 0138 |
| 2026-12-22 | Jalon 30 | Pages élèves plus légères : regagner de la marge sous 160 Ko, puis mises à jour n° 22 et 23 (terminé, demande n° 25 fusionnée)                                                                     | 0135 |
| 2026-12-22 | Jalon 29 | Mises à jour de décembre : demandes Dependabot n° 19 et 20 vérifiées puis amenées dans `main` (terminé, demande n° 21 fusionnée)                                                                   | 0132 |
| 2026-12-10 | Jalon 28 | Heure et langue du pays : dates et heures affichées selon le pack du déploiement (terminé, demande n° 18 fusionnée)                                                                                | 0130 |
| 2026-11-30 | Jalon 27 | Mises à jour sûres : délai de 7 jours pour Dependabot et pnpm, demandes n° 10 et 11 (terminé, demande n° 14 fusionnée)                                                                             | 0127 |
| 2026-11-19 | Jalon 25 | Fusion de la branche de travail dans `main` (plan en cours ; seul le propriétaire fusionne)                                                                                                        | 0122 |
| 2026-11-16 | D17 a    | Appareil perdu resté sans réseau : la limite (copies lisibles au plus 7 jours) est dite à l'élève et aux familles ; lecture hors ligne inchangée                                                   | 0121 |
| 2026-11-16 | D18      | Claude Code n'a pas le droit de lire la clé privée `age` ni les sauvegardes (`.claude/settings.json`)                                                                                              | 0121 |
| 2026-11-12 | Jalon 24 | Revue de sécurité des Jalons 16 à 23 (plan en cours)                                                                                                                                               | 0119 |
| 2026-11-11 | Jalon 23 | Remise en ordre (plan en cours)                                                                                                                                                                    | 0115 |

## Hypothèses à vérifier

Toujours ouvertes au 2026-11-12 (les hypothèses réglées depuis sont dans `docs/historique.md`) :

- Durées de conservation (365 / 30 / 730 jours ; purge étendue non fixée) et sort des résumés après suppression : à valider par un juriste.
- Âge de la majorité au Gabon inconnu : tout élève est traité comme mineur jusqu'à l'avis du juriste.
- Copies gardées 7 jours sur le téléphone (D14) : à confirmer par le juriste (Q20).
- Valeurs provisoires du pack (Professeur Maths 3e, FAQ, délais, recrutement, seuils du pilote) proposées par Claude Code : à valider par le propriétaire et le référent.
- Tous les programmes du pack Gabon sont provisoires (base francophone générique) ; volumes horaires et coefficients inconnus ; le programme officiel de 3e est introuvable en ligne (Jalon 21).
- Classement des matières en couches universel / adaptable / local, et des tests en `@interdit` / `@pedagogie` : propositions de Claude Code.
- Les 16 skills du Coordinateur et les skills « élèves mineurs » et « files d'approbation » : rédigées par Claude Code, à relire.
- Email : code à 6 chiffres au lieu d'un lien magique (écart avec l'ADR 0003, à confirmer par le propriétaire).
- Temps indicatifs de la liste d'attentes (ADR 0116) : estimations de Claude Code.

## Questions ouvertes

1. Fournisseurs : hébergement, SMS, avatar, voix, WhatsApp ; budget par vidéo.
2. Premier enseignant-référent de Maths 3e ; curriculum officiel (lettre prête, D16).
3. Juriste local : dossier prêt à envoyer (protection des données, mineurs, Q19 enseignant de la classe, Q20 copies sur le téléphone, durées).
4. Skills propres au projet encore à écrire : français, accueil WhatsApp, pipeline voix/avatar, lecture de PDF, sourcing éthique ; planification d'entretiens pour le Recruteur.
5. Séries techniques F/G : à définir avec des enseignants techniques.
6. Heures du journal de l'administration à l'heure du pays ? (bilan du Jalon 22, facultatif).

## Environnement et pièges connus

- **Environnement cloud « Poppy »** (personnel) : hôtes ajoutés avec accord (www.fomesoutra.com, info241.com, gabonmediatime.com, www.gabonreview.com, lunion-archives.org, www.lunion-archives.org) ; script de démarrage `pnpm install --frozen-lockfile` dans `Plateforme-ENSEIGNEMENT/application`. WebFetch ne passe pas par le proxy : utiliser `curl` ; `fetch` de Node demande `NODE_USE_ENV_PROXY=1`.
- **Navigateur** : depuis Playwright 1.65 (Jalon 26), lancer les tests de bout en bout avec `CHEMIN_CHROMIUM=/opt/pw-browsers/chromium` (navigateur préinstallé de cet environnement, plus ancien) ; GitHub installe le sien.
- **Versions** : Node 22 partout ; `@types/node` reste en 22.x (règle Dependabot, test `flux-github.test.ts`, ADR 0125). Aucune version de moins de 7 jours : Dependabot (`cooldown`, ADR 0128) et pnpm (`minimumReleaseAge`, ADR 0129) l'appliquent d'eux-mêmes ; une exception se décide avec le propriétaire.
- **Bibliothèque Anthropic** : 1.x (1.23.0 depuis le Jalon 30 ; les flux ne sont jamais renvoyés, un appel simple coupé peut l'être), version d'API 2026-10-21 : jamais `temperature`/`top_p`/`top_k`, jamais de citations dans un message « user » (test `version-api.test.ts`, ADR 0126) ; premier appel réel = vérification minimale.
- **Poids des pages** : le préchargement des liens visibles compte dans les « données » et varie selon la machine ; une page chargée de liens les met en `prefetch={false}` (ADR 0124). Le message d'échec du test de poids donne le détail par type.
- **Imports** : dans `src/lib/pack-pays/` et `src/lib/production/`, les imports locaux portent l'extension `.ts` (scripts lancés par `node`).
- **Contrôle rapide** : 6 contrôles depuis l'étape 3 du Jalon 23 (format, lint, types, unitaires, liens, audit) ; un lien Markdown cassé le fait échouer.
- **Prettier** : ne jamais le lancer sur `CLAUDE.md` (il déforme le §5 du propriétaire) ; lancé sur un dossier entier de `referentiels/`, il reformate des fichiers qui ne le sont pas : ne viser que les fichiers modifiés, et ne pas le lancer sur un document hors `application/` qu'on ne fait que corriger d'une ligne (il réaligne des tableaux entiers).
- **Tests de bout en bout qui partagent la base** :
  - prendre une tranche de numéros libre (déjà prises jusqu'à `+999 000 044 xx`) et un chapitre qu'aucun autre test ne cite ;
  - `zz-an3-mathematiques` : `portabilite.spec.ts` y compte 2 chapitres validés sur 3 ;
  - `zz-an2-mathematiques/proportions` : réservé à `journee-pays-z.spec.ts` ;
  - `ga-5e-mathematiques/statistiques-moyenne` : réservé à `journee-ouverture.spec.ts` ;
  - la file humaine contient les signalements des autres tests : viser un signalement par son identifiant.
- **Next** : une page qui redirige selon la base doit lire la session d'abord, sinon elle est pré-rendue au build. `session_active` n'est accordée qu'à `anon`.
- **Hors ligne** : `context.setOffline` ne coupe pas le service worker : refuser aussi les requêtes par `context.route`.
- **Messages dans l'adresse** : une action qui redirige avec un message passe par `messageSigne()` ; la page le lit par `messageDeLAdresse()` (non signé = rien d'affiché).
- **Jour** : la base est la seule horloge du jour (`aujourdhui()`) ; la base locale reste en UTC.
- **Mot « série »** : jamais en dur dans un texte affiché ; utiliser le mot du pays (`appellation`, ADR 0111). Le test de garde ne l'attrape pas : relire les textes.
- **Mots interdits par le test de garde** dans le code : écrire « examen de fin de 3e » ou « institution chargée des programmes » plutôt qu'un nom d'examen ou d'institution.

## État d'avancement

- **Jalons 1 à 26 faits** (passages réels des agents mis à part) ; dernier bilan : [`docs/bilans/jalon-26.md`](docs/bilans/jalon-26.md). **`main` contient tout** depuis la fusion de la demande n° 9 (2026-11-30). Bilans dans `docs/bilans/`, décisions dans `docs/decisions/` (ADR 0001 à 0142).
- **La plateforme est construite et testée en simulation** : inscription avec accord du parent, catalogue, leçons, quiz, professeur IA, plan de révision, hors ligne, espaces du référent, de l'enseignant et de l'administration, pilotage complet du pilote (conditions, critères, semaine, fin, clôture), dix agents simulés, exploitation (sauvegardes chiffrées, migrations suivies, paquet, répétition générale), deux packs (Gabon, pays fictif Z) et un modèle pour en ajouter.
- **Rien n'est déployé, rien n'est souscrit, aucun élève réel.** Rien de technique ne bloque le pilote : ce qui reste dépend du propriétaire (liste par urgence).
- **Jalons suspendus** : Jalon 21, étapes 2 et 3 (programme du pilote complet) attendent le curriculum de Maths 3e ; l'étape « passages réels des agents » des Jalons 13 à 23 attend la clé API, la relecture des deux skills et l'accord sur le coût (~121 USD).
- **Derniers chiffres** (2026-11-12) : 358 tests unitaires, 150 scénarios de base, 128 de bout en bout ; `pnpm controler` 10 / 10 ; GitHub Actions vert.
- **Journal détaillé** : une ligne par étape faite, en tête de « État d'avancement » dans `docs/historique.md`.

## Prochaine étape

Jalon 25 terminé sauf les passages réels (clé) ; `main` à jour, branche de travail repartie de `main`. Jalon 26 terminé sauf les passages réels (clé) : demande n° 9 fusionnée, `main` vert, branche repartie de `main`. Demandes Dependabot n° 10 et 11 ouvertes avec des versions de moins d'une semaine : ne pas fusionner tout de suite. Jalon 27 (mises à jour sûres, plan `docs/plans/jalon-27.md`, ADR 0127) : étape 1 faite (délai de 7 jours pour Dependabot, ADR 0128) ; étape 2 faite (ADR 0129 : pnpm refuse les versions de moins de 7 jours ; cross-spawn 7.1.2) ; étape 3 faite : demande n° 14 fusionnée le 2026-12-08 (`965238d`), `main` vert, branche repartie de `main` ; **jalon terminé**. Dependabot a fermé les n° 12 et 13 et ouvert la n° 15 (bibliothèque Anthropic 1.15.0, Supabase 2.120.0) : à traiter au prochain passage, ne pas fusionner directement. **Jalon 28** (heure et langue du pays, plan `docs/plans/jalon-28.md`, ADR 0130) : étape 1 faite (ADR 0131 : `src/lib/dates.ts`, seul endroit qui formate une date, réglages lus dans la table `pays` par `src/lib/serveur/affichage.ts`) ; étape 2 faite (bout en bout `heure-du-pays.spec.ts`, capture, poids : 3 pages à +1 Ko, dans le budget) ; étape 3 faite : demande n° 18 fusionnée le 2026-12-22 (`aa08d24`), `main` vert, branche repartie de `main` ; **jalon terminé**. **Jalon 29** (mises à jour de décembre, plan `docs/plans/jalon-29.md`, ADR 0132) : étape 1 faite (ADR 0133 : Next.js 16.5.1, Playwright 1.66.0 et le reste hors bibliothèque Anthropic ; +2 Ko par page ; liens secondaires de `/espace` sans préchargement, 155 / 160 Ko ; pages élèves les plus lourdes à 158 / 160 Ko) ; étape 2 faite (ADR 0134 : bibliothèque Anthropic 1.21.0, aucun changement de code, tests simulés inchangés) ; étape 3 faite : demande n° 21 fusionnée le 2026-12-22 (`13a8a98`), `main` vert, branche repartie de `main` ; **jalon terminé**. Dependabot n° 22 (CodeQL 4.39.7) et 23 (Next.js 16.5.2, types de React, eslint-config-next, Vite 8.4.4) : prochain passage, ne pas fusionner directement ; surveiller le poids des pages élèves (158 / 160 Ko). **Jalon 30** (pages élèves plus légères, plan `docs/plans/jalon-30.md`, ADR 0135) : étape 1 faite (inventaire `docs/performance/inventaire-jalon-30.md` : cadre > 90 % ; allègements A doublon `Link` ~3 Ko, B préchargement des liens de retour ~2 Ko par lien, C page d'erreur générale ~1 Ko) ; étape 2 faite (ADR 0136 : page introuvable sans `Link`, seules les actions principales préchargées sur les pages élèves ; leçon 156, `/espace` 155, les autres ≤ 154 / 160 Ko) ; étape 3 faite (ADR 0137 : CodeQL 4.39.7, Next.js 16.5.3, bibliothèque Anthropic 1.23.0 et 4 autres ; poids inchangés) ; étape 4 faite : demande n° 25 fusionnée le 2026-12-28 (`5185119`), `main` vert, branche repartie de `main` ; **jalon terminé**. Dependabot n° 26 fermée (Vite 8.4.5 arrivé par le Jalon 31). **Jalon 31** (accessibilité revue, plan `docs/plans/jalon-31.md`, ADR 0138) : étape 1 faite (revue `docs/accessibilite/revue-jalon-31.md` : 41 pages conformes à l'audit, au mode sombre, au clavier et à 320 px ; écarts E1 titres d'onglet identiques, E2 erreurs non reliées au champ, E3 texte collé du lecteur vidéo, E4 audit partiel) ; étape 2 faite (ADR 0139 : titres d'onglet fixes, sans prénom, garde `src/lib/titres-pages.test.ts` ; erreurs reliées au champ ; vérification `tests/commun/accessibilite.ts` faite dans `poids-pages.spec.ts`, un seul parcours) ; étape 3 faite (ADR 0140 : Vite 8.4.5 ; workflow `agents-dependances.yml`, simulé et sans clé, liste attendue `tests/non-conformes-simulation.json` à tenir à jour) ; étape 4 faite : demande n° 27 fusionnée le 2026-12-28 (`2221235`), `main` vert, branche repartie de `main` ; **jalon terminé**. Aucune demande ouverte. **Jalon 32** (revue de sécurité des Jalons 25 à 31, plan `docs/plans/jalon-32.md`, ADR 0141) : étape 1 faite (revue `docs/securite/revue-jalon-32.md` : 2 faibles S25-S26, 4 informations S27-S30, aucune décision) ; étape 2 faite (ADR 0142 : `src/lib/agents/client-anthropic.ts` seul créateur de client, clé explicite et adresse officielle, refus sans clé ; overrides semver 6.3.2 et js-yaml 4.3.3 à retirer quand Next.js et ESLint les embarqueront ; exception minimatch jusqu'au 2027-01-31 ; `timeout-minutes` sur chaque tâche) ; étape 3 sans objet ; prochaine étape : étape 4 (demande de fusion et bilan). Mesure : le test des poids dans le navigateur fait foi, pas `route-bundle-stats.json`. Dependabot ouvre désormais des demandes de mise à jour sur `main` : le propriétaire décide de chacune, rien n'est fusionné par Claude Code. Jalon 24 terminé sauf les passages réels (clé). Jalon 23 terminé sauf les passages réels (clé). Reprise du Jalon 21 dès que le curriculum arrive ; passages réels dès la clé.
