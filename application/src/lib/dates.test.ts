import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { formatsDates, reglagesDuDeploiement, type PaysAffichage } from "./dates";
import { lirePack } from "./pack-pays/lecture";

// Heure et langue du pays (Jalon 28 ; ADR 0131).
const racine = resolve(__dirname, "..", "..");

function reglagesDuPack(dossier: string) {
  const { pays } = lirePack(dossier);
  return reglagesDuDeploiement([
    {
      code: pays.code,
      fuseau: pays.fuseauHoraire,
      langue: pays.langueEnseignement,
      statut: pays.statutPack,
    },
  ]);
}

describe("affichage des dates selon le pack pays", () => {
  it("pack du Gabon : fuseau de Libreville, conventions du pays", () => {
    const reglages = reglagesDuPack(join(racine, "..", "referentiels", "gabon"));
    const dates = formatsDates(reglages);
    // 9 h en heure universelle = 10 h à Libreville (une heure d'avance, sans changement d'heure).
    expect(dates.dateHeure("2026-12-08T09:05:00Z")).toBe("8 déc. 2026, 10:05");
    expect(dates.dateHeureLongue("2026-12-08T09:05:00Z")).toBe("8 décembre 2026 à 10:05");
    expect(dates.dateHeureCourte("2026-12-08T09:05:00Z")).toBe("08/12/2026 10:05");
    expect(dates.dateCourte("2026-12-08T09:05:00Z")).toBe("08/12/2026");
  });

  it("près de minuit, le jour est celui du pays, pas celui de l'heure universelle", () => {
    const gabon = formatsDates({ fuseau: "Africa/Libreville", locale: "fr-GA" });
    expect(gabon.jourDe("2026-12-08T23:30:00Z")).toBe("9 décembre 2026");
    expect(gabon.dateCourte(new Date("2026-12-08T23:30:00Z"))).toBe("09/12/2026");
    const ouest = formatsDates({ fuseau: "America/Port-au-Prince", locale: "fr-HT" });
    expect(ouest.jourDe("2026-12-09T02:00:00Z")).toBe("8 décembre 2026");
  });

  it("un jour du calendrier (AAAA-MM-JJ) ne change jamais, quel que soit le fuseau", () => {
    for (const fuseau of ["Africa/Libreville", "Pacific/Kiritimati", "Pacific/Pago_Pago", "UTC"]) {
      const dates = formatsDates({ fuseau, locale: "fr-GA" });
      expect(dates.jour("2026-11-03")).toBe("3 novembre 2026");
      expect(dates.jour("2026-11-03T00:00:00Z")).toBe("3 novembre 2026");
    }
  });

  it("changement d'heure : l'heure affichée suit la saison du pays", () => {
    const dates = formatsDates({ fuseau: "Europe/Paris", locale: "fr-ZZ" });
    expect(dates.dateHeure("2026-01-15T12:00:00Z")).toBe("15 janv. 2026, 13:00");
    expect(dates.dateHeure("2026-07-15T12:00:00Z")).toBe("15 juil. 2026, 14:00");
  });

  it("packs fictifs : leurs propres réglages, jamais ceux d'un autre pays", () => {
    const zz = reglagesDuPack(join(racine, "..", "referentiels", "zz-fictif"));
    expect(zz).toEqual({ fuseau: "UTC", locale: "fr-ZZ" });
    expect(formatsDates(zz).dateHeure("2026-12-08T09:05:00Z")).toBe("8 déc. 2026, 09:05");
    expect(reglagesDuPack(join(racine, "tests", "packs", "yy-fictif"))).toEqual({
      fuseau: "UTC",
      locale: "fr-YY",
    });
  });

  it("le pays réel du déploiement l'emporte sur les packs de test ; plusieurs pays réels : refus", () => {
    const ga: PaysAffichage = {
      code: "ga",
      fuseau: "Africa/Libreville",
      langue: "fr",
      statut: "en_preparation",
    };
    const zz: PaysAffichage = { code: "zz", fuseau: "UTC", langue: "fr", statut: "test" };
    expect(reglagesDuDeploiement([zz, ga])).toEqual({
      fuseau: "Africa/Libreville",
      locale: "fr-GA",
    });
    expect(reglagesDuDeploiement([zz])).toEqual({ fuseau: "UTC", locale: "fr-ZZ" });
    expect(() => reglagesDuDeploiement([ga, { ...zz, statut: "pilote" }])).toThrow(/sert un pays/);
    expect(() => reglagesDuDeploiement([])).toThrow(/aucun pays importé/);
  });

  it("fuseau vide ou inconnu, date illisible : erreur claire", () => {
    expect(() => formatsDates({ fuseau: "", locale: "fr-ZZ" })).toThrow(/fuseau_horaire/);
    expect(() => formatsDates({ fuseau: "Afrique/Nulle", locale: "fr-ZZ" })).toThrow(
      /Afrique\/Nulle.*fuseau_horaire/,
    );
    expect(() => formatsDates({ fuseau: "UTC", locale: "fr-ZZ" }).dateHeure("hier")).toThrow(
      /date illisible/,
    );
  });
});

describe("garde : aucun format de date écrit ailleurs que dans src/lib/dates.ts", () => {
  const fichiers = (dossier: string): string[] =>
    readdirSync(dossier).flatMap((nom) => {
      const chemin = join(dossier, nom);
      if (statSync(chemin).isDirectory()) return fichiers(chemin);
      return /\.(ts|tsx|mts)$/.test(nom) && !/\.test\.tsx?$/.test(nom) ? [chemin] : [];
    });
  const interdits = [
    /Intl\.DateTimeFormat/,
    /toLocale(Date|Time)?String/,
    /timeZone\s*:/,
    /["'`]fr-[A-Z]{2}["'`]/,
  ];

  it("ni langue, ni fuseau, ni format de date en dur dans src/ et scripts/", () => {
    const fautes = [...fichiers(join(racine, "src")), ...fichiers(join(racine, "scripts"))]
      .filter((f) => relative(racine, f) !== join("src", "lib", "dates.ts"))
      .flatMap((f) =>
        readFileSync(f, "utf8")
          .split("\n")
          .map((ligne, i) => ({ ligne, i }))
          .filter(({ ligne }) => interdits.some((r) => r.test(ligne)))
          .map(({ ligne, i }) => `${relative(racine, f)}:${i + 1} ${ligne.trim()}`),
      );
    expect(fautes).toEqual([]);
  });
});
