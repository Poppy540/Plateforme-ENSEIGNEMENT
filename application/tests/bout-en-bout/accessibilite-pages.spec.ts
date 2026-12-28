import { expect, test } from "@playwright/test";
import { verifierAccessibilite } from "../commun/accessibilite";
import { parcourirPages } from "../commun/pages-plateforme";

// Accessibilité de TOUTES les pages (Jalon 31 ; ADR 0139), ouvertes par le même parcours que les budgets de poids
// (données fictives) : audit WCAG 2.2 AA en clair, contrastes en mode sombre, structure de la page, parcours au
// clavier (repère de focus, aucun piège) et écran de 320 px (texte agrandi). Aucun écart admis.
test("toutes les pages accessibles (audit, mode sombre, clavier, écran étroit)", async ({
  browser,
}) => {
  test.setTimeout(20 * 60_000);
  const ecarts: string[] = [];
  let pages = 0;
  await parcourirPages(browser, async (p) => {
    pages++;
    ecarts.push(...(await verifierAccessibilite(browser, p)));
  });
  console.log(`Accessibilité : ${pages} pages vérifiées, ${ecarts.length} écart(s).`);
  expect(ecarts, ecarts.join("\n")).toEqual([]);
});
