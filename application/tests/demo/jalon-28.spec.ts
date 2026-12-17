import { expect, test } from "@playwright/test";
import { creerAdministrateurFictif, executerSql, seConnecter } from "../bout-en-bout/outils";

// Captures du Jalon 28 : heures à l'heure du pays (ADR 0131). Compte et textes FICTIFS.
// Régénérer : pnpm demo:captures tests/demo/jalon-28.spec.ts
const DOSSIER = process.env.DOSSIER_CAPTURES_JALON_28 ?? "../docs/demo/jalon-28";

test("journal du pilote : heure du pays, sans « (UTC) »", async ({ page }) => {
  await executerSql(
    "insert into journal_pilote (type, texte, cree_le, cree_par) values ('note', $1, $2, 'demo-jalon-28')",
    ["Note fictive écrite à 23 h 30, heure universelle", "2026-12-08T23:30:00Z"],
  );
  await creerAdministrateurFictif("+999 000 028 02");
  await seConnecter(page, "+999 000 028 02");
  await page.goto("/administration/journal");
  const entree = page.getByRole("listitem").filter({ hasText: "Note fictive écrite à 23 h 30" });
  await expect(entree).toBeVisible();
  await entree.scrollIntoViewIfNeeded();
  await entree.screenshot({ path: `${DOSSIER}/01-journal-heure-du-pays.png` });
});
