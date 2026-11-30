# 0128 — Dependabot attend 7 jours avant de proposer une version

- **Date** : 2026-11-30 · **Statut** : appliqué (Jalon 27, étape 1)

## Contexte

La règle du Jalon 20 ne retient que des versions publiées depuis au moins une semaine. Ce délai laisse le temps de repérer une version retirée ou compromise.

Dependabot, lui, proposait les versions du jour. Juste après la fusion du Jalon 26, ses demandes n° 10 et 11 en contenaient plusieurs de moins d'une semaine. Le tri se faisait donc à la main, et une fusion trop rapide aurait contourné la règle.

## Décision

1. **Délai d'attente de 7 jours** (`cooldown: default-days: 7`) dans `.github/dependabot.yml`, pour les paquets de l'application et pour les actions GitHub. La syntaxe a été vérifiée sur le schéma officiel de configuration de Dependabot (de 0 à 90 jours). La documentation de GitHub n'était pas joignable depuis l'environnement de travail.
2. **Pas de délai plus court par type de mise à jour** : un délai réduit pour les correctifs contournerait la règle.
3. **Un test** (`flux-github.test.ts`) vérifie que chaque bloc a exactement ce délai.
4. La règle est rappelée dans `docs/securite/dependances-jalon-20.md`.

## Conséquences

- Les prochaines demandes de Dependabot n'apporteront que des versions qui ont au moins une semaine. L'effet se verra à son prochain passage, le lundi ; il sera relevé au bilan.
- Les demandes n° 10 et 11, ouvertes avant ce réglage, restent à traiter à la main (étape 2, à partir du 2026-12-03).
- Une faille grave corrigée par une version du jour attendrait aussi une semaine par cette voie. Dans ce cas, la mise à jour se fait à la main, avec l'accord du propriétaire, comme pour Next.js au Jalon 25.
