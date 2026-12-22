import { expect, test } from "@playwright/test";
import { formatsDates } from "../../src/lib/dates";
import { creerAdministrateurFictif, executerSql, seConnecter } from "./outils";

// Heure et langue du pays (Jalon 28 ; ADR 0131). La base locale contient le pack du pilote (réel) et le pays
// fictif Z (test) : l'affichage suit le pays réel. Compte et textes FICTIFS.
const ADMIN = "+999 000 028 01";

test("le journal affiche l'heure du pays, et le bon jour près de minuit", async ({ page }) => {
  const [pays] = await executerSql(
    "select code, fuseau_horaire as fuseau, langue_enseignement as langue from pays where statut_pack <> 'test'",
  );
  const dates = formatsDates({
    fuseau: pays.fuseau,
    locale: `${pays.langue}-${pays.code.toUpperCase()}`,
  });
  // 23 h 30 en heure universelle : déjà le lendemain dans un pays en avance sur l'heure universelle.
  const instant = "2026-12-08T23:30:00Z";
  await executerSql(
    "insert into journal_pilote (type, texte, cree_le, cree_par) values ('note', $1, $2, 'test-heure-du-pays')",
    ["Note fictive pour l'heure du pays", instant],
  );

  await creerAdministrateurFictif(ADMIN);
  await seConnecter(page, ADMIN);
  await page.goto("/administration/journal");
  const entree = page
    .getByRole("list", { name: "Entrées du journal du pilote" })
    .getByRole("listitem")
    .filter({ hasText: "Note fictive pour l'heure du pays" });
  await expect(entree).toContainText(dates.dateHeureLongue(instant));
  await expect(page.locator("main")).not.toContainText("(UTC)");
  if (pays.fuseau !== "UTC") {
    // Le pays du pilote a une heure d'avance : l'heure universelle ne doit plus apparaître.
    const universel = formatsDates({
      fuseau: "UTC",
      locale: `${pays.langue}-${pays.code.toUpperCase()}`,
    });
    expect(dates.dateHeureLongue(instant)).not.toBe(universel.dateHeureLongue(instant));
    await expect(entree).not.toContainText(universel.dateHeureLongue(instant));
  }
});
