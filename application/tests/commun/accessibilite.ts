import AxeBuilder from "@axe-core/playwright";
import { devices, type Browser, type Page } from "@playwright/test";
import { identite } from "../../src/lib/identite";
import type { Etat, PageOuverte } from "./pages-plateforme";

// Vérifications d'accessibilité d'une page (Jalon 31 ; ADR 0139), au-delà de l'audit automatique du Jalon 7
// (ADR 0054) : mode sombre, écran étroit agrandi, clavier, structure. Chaque écart est une phrase en français qui
// nomme la page, la règle et l'élément en cause. Données FICTIVES uniquement (parcours de pages-plateforme.ts).
const BASE = "http://localhost:3100";
const TELEPHONE = devices["Pixel 7"];
const NORMES = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"];
/** Au plus autant d'appuis sur Tab par page : au-delà, la page est trop longue au clavier ou piège le focus. */
const TABULATIONS_MAX = 80;

function decrireViolations(nom: string, mode: string, violations: AxeViolation[]): string[] {
  return violations.map(
    (v) =>
      `${nom} (${mode}) — ${v.id} (${v.impact}) : ${v.help} → ${v.nodes
        .slice(0, 3)
        .map((n) => n.target.join(" "))
        .join(" | ")}`,
  );
}

type AxeViolation = Awaited<ReturnType<AxeBuilder["analyze"]>>["violations"][number];

async function ouvrir(browser: Browser, chemin: string, etat: Etat | undefined, options = {}) {
  const contexte = await browser.newContext({
    ...TELEPHONE,
    baseURL: BASE,
    storageState: etat,
    ...options,
  });
  const page = await contexte.newPage();
  await page.goto(chemin, { waitUntil: "networkidle" });
  return { contexte, page };
}

/** Titre d'onglet propre à la page, langue, un seul titre principal, un repère principal. */
async function structure(page: Page, nom: string, chemin: string): Promise<string[]> {
  const ecarts: string[] = [];
  const titre = await page.title();
  if (!titre.trim()) ecarts.push(`${nom} — la page n'a pas de titre (onglet)`);
  else if (chemin !== "/" && titre === identite.nom)
    ecarts.push(`${nom} — titre d'onglet générique « ${titre} » : la page doit avoir le sien`);
  const langue = await page.locator("html").getAttribute("lang");
  if (!langue) ecarts.push(`${nom} — la langue de la page n'est pas déclarée`);
  const h1 = await page.locator("h1").count();
  if (h1 !== 1) ecarts.push(`${nom} — ${h1} titre(s) principal(aux) <h1> au lieu d'un seul`);
  const principal = await page.locator("main, [role=main]").count();
  if (principal !== 1)
    ecarts.push(`${nom} — ${principal} zone(s) principale(s) <main> au lieu d'une`);
  return ecarts;
}

/**
 * Parcours au clavier : chaque élément qui reçoit le focus doit être visible et porter un repère de focus, et la
 * tabulation doit pouvoir quitter la page (aucun piège).
 */
async function clavier(page: Page, nom: string): Promise<string[]> {
  const ecarts: string[] = [];
  const vus: string[] = [];
  let repetitions = 0;
  for (let i = 0; i < TABULATIONS_MAX; i++) {
    await page.keyboard.press("Tab");
    const etat = await page.evaluate(() => {
      const el = document.activeElement as HTMLElement | null;
      if (!el || el === document.body) return null;
      const style = getComputedStyle(el);
      const rect = el.getBoundingClientRect();
      const repere =
        (style.outlineStyle !== "none" && parseFloat(style.outlineWidth) >= 2) ||
        (style.boxShadow !== "none" && style.boxShadow !== "");
      const texte = (
        el.getAttribute("aria-label") ||
        el.textContent ||
        el.getAttribute("name") ||
        ""
      )
        .trim()
        .replace(/\s+/g, " ")
        .slice(0, 40);
      return {
        cle: `${el.tagName.toLowerCase()}#${el.id}|${texte}|${Math.round(rect.top + window.scrollY)}`,
        description: `<${el.tagName.toLowerCase()}> « ${texte} »`,
        visible: el.checkVisibility() && rect.width > 0 && rect.height > 0,
        repere,
      };
    });
    if (!etat) return ecarts; // retour au début du document : la tabulation sort de la page.
    // Un champ de date garde le focus le temps de ses trois parties (jour, mois, année) : bloqué au-delà.
    if (vus.at(-1) === etat.cle) {
      if (++repetitions > 3) {
        ecarts.push(`${nom} — le focus reste bloqué sur ${etat.description}`);
        return ecarts;
      }
      continue;
    }
    repetitions = 0;
    if (vus.includes(etat.cle)) return ecarts; // tour complet.
    vus.push(etat.cle);
    if (!etat.visible)
      ecarts.push(`${nom} — un élément caché reçoit le focus : ${etat.description}`);
    else if (!etat.repere)
      ecarts.push(`${nom} — aucun repère de focus visible sur ${etat.description}`);
  }
  ecarts.push(`${nom} — plus de ${TABULATIONS_MAX} arrêts au clavier sans revenir au début`);
  return ecarts;
}

/** Écran de 320 px de large (téléphone, texte agrandi à 200 %) : rien ne doit déborder à l'horizontale. */
async function ecranEtroit(page: Page, nom: string): Promise<string[]> {
  const debord = await page.evaluate(() => {
    const largeur = document.documentElement.clientWidth;
    if (document.documentElement.scrollWidth <= largeur + 1) return null;
    const fautifs = [...document.querySelectorAll("body *")]
      .filter((el) => el.getBoundingClientRect().right > largeur + 1)
      .filter((el) => getComputedStyle(el).position !== "fixed")
      .map((el) => {
        const e = el as HTMLElement;
        return `<${e.tagName.toLowerCase()}${e.className ? "." + String(e.className).split(" ")[0] : ""}>`;
      });
    return {
      largeur: document.documentElement.scrollWidth,
      fautifs: [...new Set(fautifs)].slice(0, 4),
    };
  });
  return debord
    ? [`${nom} — à 320 px, la page déborde (${debord.largeur} px) : ${debord.fautifs.join(", ")}`]
    : [];
}

/** Toutes les vérifications d'une page ; liste vide : aucun écart. */
export async function verifierAccessibilite(browser: Browser, p: PageOuverte): Promise<string[]> {
  const ecarts: string[] = [];

  const clair = await ouvrir(browser, p.chemin, p.etat);
  const audit = await new AxeBuilder({ page: clair.page }).withTags(NORMES).analyze();
  ecarts.push(...decrireViolations(p.nom, "clair", audit.violations));
  ecarts.push(...(await structure(clair.page, p.nom, p.chemin)));
  ecarts.push(...(await clavier(clair.page, p.nom)));
  await clair.contexte.close();

  const sombre = await ouvrir(browser, p.chemin, p.etat, { colorScheme: "dark" });
  const contraste = await new AxeBuilder({ page: sombre.page })
    .withRules(["color-contrast"])
    .analyze();
  ecarts.push(...decrireViolations(p.nom, "sombre", contraste.violations));
  await sombre.contexte.close();

  const etroit = await ouvrir(browser, p.chemin, p.etat, {
    viewport: { width: 320, height: 640 },
    screen: { width: 320, height: 640 },
  });
  ecarts.push(...(await ecranEtroit(etroit.page, p.nom)));
  await etroit.contexte.close();

  return ecarts;
}
