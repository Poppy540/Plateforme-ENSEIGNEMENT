import Anthropic from "@anthropic-ai/sdk";

// Client de l'API Claude (revue du Jalon 32, S25 et S30 ; ADR 0142). La clé est passée explicitement : elle
// devient le seul identifiant du client, et la bibliothèque ne cherche plus d'autre compte (profils, fichiers
// d'identifiants du serveur, fédération d'identité). Sans clé, aucun client : un arrêt net vaut mieux qu'un appel
// au nom d'un compte que le propriétaire ne contrôle pas. L'adresse de l'API est fixée elle aussi : une variable
// ANTHROPIC_BASE_URL posée sur le serveur n'enverrait pas la clé ailleurs. La clé n'est jamais journalisée.

/** Adresse officielle de l'API Claude. */
export const ADRESSE_API_CLAUDE = "https://api.anthropic.com";

export function creerClientAnthropic(
  environnement: Readonly<Record<string, string | undefined>> = process.env,
): Anthropic {
  const cle = environnement.ANTHROPIC_API_KEY?.trim();
  if (!cle)
    throw new Error(
      "Clé de l'API Claude absente (variable ANTHROPIC_API_KEY du serveur) : aucun appel au modèle sans elle.",
    );
  return new Anthropic({ apiKey: cle, baseURL: ADRESSE_API_CLAUDE });
}
