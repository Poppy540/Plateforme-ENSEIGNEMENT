# 0131 — Dates et heures affichées selon le pays du déploiement

- **Date** : 2026-12-16 · **Statut** : appliqué (Jalon 28, étape 1)

## Contexte

Vingt-quatre fichiers formataient eux-mêmes leurs dates, avec une langue et un fuseau écrits dans le code (« fr », « fr-FR », `timeZone: "UTC"`). Conséquences :

- au Gabon, chaque heure affichée avait une heure de retard (le journal de l'administration ajoutait « (UTC) ») ;
- près de minuit, la date d'un événement pouvait tomber sur la veille ou le lendemain (semaine et fin du pilote) ;
- un nouveau pays aurait dû modifier le code, contrairement au principe du pack pays (ADR 0001, 0005).

Le pack contient déjà `fuseau_horaire` et `langue_enseignement` (`pays.yaml`), importés dans la table `pays`.

## Décision

1. **Un seul module, `src/lib/dates.ts`**, formate dates et heures. Il distingue :
   - le **jour du calendrier** (AAAA-MM-JJ : dates du pilote, preuves des conditions) : jamais converti, donc jamais décalé ;
   - l'**instant** (création, décision, envoi) : affiché dans le fuseau du pays.
2. **Les réglages viennent de la table `pays`** (`src/lib/serveur/affichage.ts`) : ceux de l'unique pays réel du déploiement (ADR 0114) ; à défaut, ceux de l'unique pack de test (base de développement). Plusieurs pays réels aux réglages différents : erreur claire. Ils sont lus une fois par processus ; après l'import d'un autre pack, on redémarre l'application, comme après `pnpm base:fuseau`.
3. **Conventions d'écriture** : la langue du pack suivie du code du pays (par exemple « fr-SN »). Un pays inconnu des navigateurs retombe sur la langue seule.
4. **Copies hors ligne** : l'heure est celle de l'appareil de l'élève, la langue est transmise par le serveur.
5. **Test de garde** (`dates.test.ts`) : en dehors de `src/lib/dates.ts`, aucun `Intl.DateTimeFormat`, `toLocale…String`, `timeZone:` ni code de langue régionale dans `src/` et `scripts/`.
6. **Hors de cette décision** :
   - la langue des pages (`<html lang="fr">`) reste celle de l'interface, écrite en français (ADR 0012) ;
   - les montants en dollars des coûts ne sont pas des dates et ne changent pas.

## Vérifications (étape 2, 2026-12-17)

- Test de bout en bout `heure-du-pays.spec.ts` : une note du journal écrite à 23 h 30 en heure universelle s'affiche « 9 décembre 2026 à 00:30 » (heure du pays du pilote), sans « (UTC) ». Capture : `docs/demo/jalon-28/`.
- Poids des 41 pages mesurés avant et après le jalon, sur la même machine : 38 inchangés, 3 pages d'élève à +1 Ko (l'outil des dates sert aussi aux copies hors ligne), toutes dans leur budget. Aucun budget relevé.
- Cas limites couverts par les tests unitaires : minuit, changement d'heure, fuseau vide ou inconnu, plusieurs pays.

## Conséquences

- Au Gabon, les heures s'affichent à l'heure de Libreville, sans mention « (UTC) ». La question facultative du Jalon 22 (heures du journal) est réglée et retirée de la liste d'attentes.
- Les dates restent enregistrées en heure universelle ; seul l'affichage change.
- Un nouveau pays n'a rien à changer dans le code pour ses dates : son `pays.yaml` suffit.
