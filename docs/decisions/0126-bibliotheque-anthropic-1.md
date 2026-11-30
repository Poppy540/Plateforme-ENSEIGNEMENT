# 0126 — Bibliothèque Anthropic 1.x et version d'API 2026-10-21

- **Date** : 2026-11-30 · **Statut** : appliqué (Jalon 26, étape 3) ; **à confirmer par un appel réel** à la première clé

## Contexte

Dependabot proposait de passer la bibliothèque Anthropic des agents (`@anthropic-ai/sdk`) de 0.131 à 1.x (demande n° 5).

Ce n'est pas une mise à jour ordinaire. La version 1.0.0 envoie la **version d'API 2026-10-21** au lieu de 2023-06-01, et cette version change des règles. Guide officiel : <https://platform.claude.com/docs/en/api/migration-2026-10-21>.

| Changement de la version 2026-10-21                     | Ce qu'il fait                       | Effet sur la plateforme                                                               |
| ------------------------------------------------------- | ----------------------------------- | ------------------------------------------------------------------------------------- |
| `temperature`, `top_p`, `top_k`                         | Leur envoi provoque une erreur 400. | Aucun : la plateforme ne les envoie pas.                                              |
| Bloc `document` dans un message de l'assistant          | Provoque une erreur.                | Aucun : les PDF officiels (Conformité) sont envoyés dans le message de l'utilisateur. |
| Texte avec `citations` dans un message de l'utilisateur | Provoque une erreur.                | Aucun : la plateforme n'utilise pas les citations.                                    |
| Champs renommés de l'API d'administration               | Les anciens noms disparaissent.     | Aucun : la plateforme ne l'utilise pas.                                               |

La bibliothèque elle-même change aussi :

| Changement de la bibliothèque                                         | Effet sur la plateforme                                 |
| --------------------------------------------------------------------- | ------------------------------------------------------- |
| `MessageParam` devient un type par rôle.                              | Le code passe le contrôle des types sans modification.  |
| La clé est envoyée en `Authorization: Bearer` au lieu de `X-Api-Key`. | Aucun : pas de mandataire entre la plateforme et l'API. |
| Un client ne porte plus qu'un identifiant.                            | Aucun : la clé vient de `ANTHROPIC_API_KEY`, seule.     |
| La licence devient Apache 2.0, au lieu de MIT.                        | Aucun : licence libre compatible.                       |

## Décision

1. **Version 1.13.0** : la dernière publiée depuis au moins une semaine. La 1.14.0 n'avait que 6 jours.
2. **Aucune version d'API imposée à la main** : la bibliothèque envoie d'elle-même la version 2026-10-21.
3. **Aucune modification du code des agents.** Les recherches du guide ne trouvent rien, et le contrôle des types passe.
4. **Un test de garde**, `src/lib/agents/version-api.test.ts`, vérifie que :
   - la bibliothèque reste en 1.x ;
   - aucun paramètre d'échantillonnage n'est réintroduit ;
   - aucune version d'API n'est imposée ;
   - le code des agents n'emploie pas de citations.

## Vérifications

- Contrôle rapide : 6 sur 6.
- Batteries simulées des huit agents : résultats identiques à ceux de la version 0.131. Les seules non-conformités sont celles connues du modèle simulé :
  - Professeur : TC-02, TC-09, TC-10, PR-03, PR-06 ;
  - Évaluateur : EV-02 à EV-04, EF-01, EF-02 ;
  - Coordinateur : CM-02, CM-12, CM-16.
- **Pas d'appel réel** : il faut la clé et l'accord du propriétaire. Les tests simulés ne prouvent pas que l'API accepte les requêtes réelles. Le premier passage réel (étape 4) commencera par un appel minimal (`max_tokens` court, coût de l'ordre du centime) pour le confirmer.

## Conséquences

- La demande de Dependabot n° 5 devient inutile une fois cette version dans `main`.
- Si un jour un mandataire ou une passerelle s'intercale devant l'API, il devra lire l'en-tête `Authorization`, et non plus `X-Api-Key`.
- Si `ANTHROPIC_API_KEY` et `ANTHROPIC_AUTH_TOKEN` sont tous deux définis, la bibliothèque prend la clé et écrit un avertissement. Il ne faut en définir qu'un.
