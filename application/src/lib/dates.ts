// Affichage des dates et des heures selon le pays du déploiement (Jalon 28 ; ADR 0131). C'est le SEUL endroit
// qui formate une date : un test de garde (dates.test.ts) refuse tout autre format écrit dans le code. Le fuseau
// et la langue viennent du pack pays (`pays.yaml` : fuseau_horaire, langue_enseignement), jamais du code.
// Les dates restent enregistrées en heure universelle ; seul l'affichage suit le pays.

/** Ce qu'il faut savoir d'un pays importé pour afficher ses dates (table `pays`). */
export interface PaysAffichage {
  code: string;
  fuseau: string;
  langue: string;
  statut: string;
}

export interface ReglagesAffichage {
  /** Fuseau IANA du pays, par exemple « Africa/Dakar ». */
  fuseau: string;
  /** Langue et pays au format des navigateurs, langue du pack suivie du code du pays, par exemple « fr-SN » (conventions d'écriture du pays). */
  locale: string;
}

/**
 * Réglages d'affichage du déploiement : ceux de l'unique pays réel importé (un déploiement sert un pays,
 * ADR 0114) ; à défaut, ceux de l'unique pack de test (base de développement). Sinon, une erreur claire.
 */
export function reglagesDuDeploiement(pays: readonly PaysAffichage[]): ReglagesAffichage {
  const reels = pays.filter((p) => p.statut !== "test");
  const retenus = reels.length > 0 ? reels : pays;
  if (retenus.length === 0)
    throw new Error("Affichage des dates : aucun pays importé (pnpm pack:sql, puis psql).");
  const choix = [...new Map(retenus.map((p) => [`${p.fuseau}|${p.langue}`, p])).values()];
  if (choix.length > 1)
    throw new Error(
      `Affichage des dates : un déploiement sert un pays, or ${retenus.length} pays ont des fuseaux ou des langues différents (${retenus.map((p) => `${p.code} ${p.fuseau} ${p.langue}`).join(", ")}).`,
    );
  const { code, fuseau, langue } = choix[0];
  return { fuseau, locale: `${langue}-${code.toUpperCase()}` };
}

export interface FormatsDates {
  /** Jour du calendrier (« 3 novembre 2026 ») à partir de AAAA-MM-JJ : aucune conversion de fuseau. */
  jour(aaaaMmJj: string): string;
  /** Jour (« 3 novembre 2026 ») où tombe un instant, dans le fuseau du pays. */
  jourDe(instant: Date | string): string;
  /** Date courte d'un instant (« 03/11/2026 »). */
  dateCourte(instant: Date | string): string;
  /** Date et heure courtes (« 03/11/2026 14:05 »). */
  dateHeureCourte(instant: Date | string): string;
  /** Date et heure (« 3 nov. 2026, 14:05 »). */
  dateHeure(instant: Date | string): string;
  /** Date longue et heure (« 3 novembre 2026 à 14:05 »). */
  dateHeureLongue(instant: Date | string): string;
}

function formateur(options: Intl.DateTimeFormatOptions, reglages: ReglagesAffichage) {
  try {
    return new Intl.DateTimeFormat(reglages.locale, options);
  } catch (e) {
    throw new Error(
      `Affichage des dates : fuseau « ${options.timeZone} » ou langue « ${reglages.locale} » inconnus (pays.yaml du pack : fuseau_horaire, langue_enseignement).`,
      { cause: e },
    );
  }
}

function enDate(instant: Date | string): Date {
  const d = instant instanceof Date ? instant : new Date(instant);
  if (Number.isNaN(d.getTime()))
    throw new Error(`Affichage des dates : date illisible « ${instant} ».`);
  return d;
}

export function formatsDates(reglages: ReglagesAffichage): FormatsDates {
  if (!reglages.fuseau)
    throw new Error(
      "Affichage des dates : le pack du pays n'a pas de fuseau (pays.yaml : fuseau_horaire).",
    );
  const tz = reglages.fuseau;
  // Un jour du calendrier n'a pas d'heure : on le lit et on l'écrit en heure universelle pour ne jamais le décaler.
  const calendrier = formateur({ dateStyle: "long", timeZone: "UTC" }, reglages);
  const long = formateur({ dateStyle: "long", timeZone: tz }, reglages);
  const court = formateur({ dateStyle: "short", timeZone: tz }, reglages);
  const courtHeure = formateur({ dateStyle: "short", timeStyle: "short", timeZone: tz }, reglages);
  const moyenHeure = formateur({ dateStyle: "medium", timeStyle: "short", timeZone: tz }, reglages);
  const longHeure = formateur({ dateStyle: "long", timeStyle: "short", timeZone: tz }, reglages);
  return {
    jour: (aaaaMmJj) => calendrier.format(enDate(`${aaaaMmJj.slice(0, 10)}T00:00:00Z`)),
    jourDe: (instant) => long.format(enDate(instant)),
    dateCourte: (instant) => court.format(enDate(instant)),
    dateHeureCourte: (instant) => courtHeure.format(enDate(instant)),
    dateHeure: (instant) => moyenHeure.format(enDate(instant)),
    dateHeureLongue: (instant) => longHeure.format(enDate(instant)),
  };
}

/**
 * Formats pour le navigateur (copies hors ligne) : l'heure de l'appareil, qui est celle où se trouve l'élève,
 * et la langue du pays transmise par le serveur.
 */
export function formatsDuNavigateur(locale: string): FormatsDates {
  const fuseau = Intl.DateTimeFormat().resolvedOptions().timeZone;
  return formatsDates({ fuseau, locale });
}
