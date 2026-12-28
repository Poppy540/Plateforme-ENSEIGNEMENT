import { readFileSync, readdirSync } from "node:fs";
import { join, relative } from "node:path";
import { describe, expect, it } from "vitest";

// Titre d'onglet de chaque page (WCAG 2.4.2 ; Jalon 31, ADR 0139). Toute page déclare un titre fixe ; seule
// l'accueil garde le nom de la plateforme. Un titre ne contient jamais de valeur dynamique (prénom, nom de
// candidat…) : l'historique d'un téléphone partagé le garderait.
const APP = join(__dirname, "..", "app");

function pages(dossier: string): string[] {
  return readdirSync(dossier, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory()
      ? pages(join(dossier, e.name))
      : e.name === "page.tsx"
        ? [join(dossier, e.name)]
        : [],
  );
}

describe("titres d'onglet des pages (Jalon 31, ADR 0139)", () => {
  const liste = pages(APP).map((p) => ({
    route: relative(APP, p),
    source: readFileSync(p, "utf8"),
  }));

  it("trouve les pages de l'application", () => {
    expect(liste.length).toBeGreaterThan(40);
  });

  for (const { route, source } of liste) {
    if (route === "page.tsx") continue; // accueil : nom de la plateforme (titre par défaut de la racine)
    it(`${route} déclare un titre fixe`, () => {
      const titre = source.match(/export const metadata: Metadata = \{ title: "([^"]+)" \};/);
      expect(
        titre,
        `${route} : ajouter export const metadata: Metadata = { title: "…" };`,
      ).not.toBeNull();
      expect(source).not.toMatch(/generateMetadata/);
    });
  }

  it("aucun titre en double entre deux pages", () => {
    const titres = liste
      .map((p) => p.source.match(/title: "([^"]+)"/)?.[1])
      .filter((t): t is string => Boolean(t));
    expect(new Set(titres).size).toBe(titres.length);
  });
});
