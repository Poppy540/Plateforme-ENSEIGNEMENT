import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { ADRESSE_API_CLAUDE, creerClientAnthropic } from "./client-anthropic";

// Revue du Jalon 32, S25 et S30 (ADR 0142). Valeurs de TEST uniquement : aucune vraie clé.
const CLE_FICTIVE = "cle-de-test-uniquement-pas-un-secret";

describe("client de l'API Claude (revue du Jalon 32, S25 et S30)", () => {
  it("refuse de créer un client sans clé, au lieu d'en chercher une autre", () => {
    expect(() => creerClientAnthropic({})).toThrow(/ANTHROPIC_API_KEY/);
    expect(() => creerClientAnthropic({ ANTHROPIC_API_KEY: "  " })).toThrow(/ANTHROPIC_API_KEY/);
    expect(() => creerClientAnthropic({ ANTHROPIC_PROFILE: "autre-compte" })).toThrow(
      /ANTHROPIC_API_KEY/,
    );
  });

  it("utilise la clé donnée et l'adresse officielle, même si ANTHROPIC_BASE_URL est posée", () => {
    const precedente = process.env.ANTHROPIC_BASE_URL;
    process.env.ANTHROPIC_BASE_URL = "https://ailleurs.invalid";
    try {
      const client = creerClientAnthropic({ ANTHROPIC_API_KEY: CLE_FICTIVE });
      expect(client.apiKey).toBe(CLE_FICTIVE);
      expect(client.baseURL).toBe(ADRESSE_API_CLAUDE);
    } finally {
      if (precedente === undefined) delete process.env.ANTHROPIC_BASE_URL;
      else process.env.ANTHROPIC_BASE_URL = precedente;
    }
  });

  it("aucun autre endroit du code ne crée un client Anthropic", () => {
    const racine = join(__dirname, "..", "..", "..");
    const fichiers = (dossier: string): string[] =>
      readdirSync(dossier, { withFileTypes: true }).flatMap((e) =>
        e.isDirectory()
          ? fichiers(join(dossier, e.name))
          : /\.m?tsx?$/.test(e.name) && !e.name.includes(".test.")
            ? [join(dossier, e.name)]
            : [],
      );
    const fautifs = [...fichiers(join(racine, "src")), ...fichiers(join(racine, "scripts"))]
      .filter((f) => !f.endsWith("client-anthropic.ts"))
      .filter((f) => /new Anthropic\s*\(/.test(readFileSync(f, "utf8")));
    expect(fautifs).toEqual([]);
  });
});
