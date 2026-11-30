import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { describe, expect, it } from "vitest";

// Bibliothèque Anthropic 1.x (Jalon 26, étape 3 ; ADR 0126) : elle envoie la version d'API 2026-10-21, qui
// refuse (erreur 400) temperature, top_p et top_k, ainsi que le texte avec citations dans un message
// « user ». Ce test empêche de les réintroduire dans le code qui appelle le modèle.
const application = resolve(__dirname, "../../..");

function fichiers(dossier: string): string[] {
  return readdirSync(dossier).flatMap((nom) => {
    const chemin = join(dossier, nom);
    if (statSync(chemin).isDirectory()) return nom === "node_modules" ? [] : fichiers(chemin);
    return /\.(ts|tsx|mts)$/.test(nom) && !/\.test\.tsx?$/.test(nom) ? [chemin] : [];
  });
}

const sources = [
  ...fichiers(join(application, "src")),
  ...fichiers(join(application, "scripts")),
].map((chemin) => ({ chemin: relative(application, chemin), texte: readFileSync(chemin, "utf8") }));

describe("version d'API de la bibliothèque Anthropic", () => {
  it("la bibliothèque est en version 1.x (version d'API 2026-10-21)", () => {
    const paquet = JSON.parse(readFileSync(join(application, "package.json"), "utf8")) as {
      dependencies: Record<string, string>;
    };
    expect(paquet.dependencies["@anthropic-ai/sdk"]).toMatch(/^\^?1\./);
  });

  it("aucun paramètre d'échantillonnage n'est envoyé au modèle", () => {
    const fautifs = sources
      .filter(({ texte }) => /\b(temperature|top_p|top_k|topP|topK)\s*:/.test(texte))
      .map(({ chemin }) => chemin);
    expect(fautifs).toEqual([]);
  });

  it("aucune version d'API n'est imposée à la main", () => {
    const fautifs = sources
      .filter(({ texte }) => /anthropic[-_]version/i.test(texte))
      .map(({ chemin }) => chemin);
    expect(fautifs).toEqual([]);
  });

  it("le code des agents n'emploie pas encore de citations", () => {
    // Si les citations arrivent un jour, ne jamais recopier un bloc cité dans un message « user ».
    const fautifs = sources
      .filter(
        ({ chemin }) => chemin.startsWith("src/lib/agents") || chemin.includes("tests-agents"),
      )
      .filter(({ texte }) => /citations\s*:\s*\{|citations\s*:\s*\[/.test(texte))
      .map(({ chemin }) => chemin);
    expect(fautifs).toEqual([]);
  });
});
