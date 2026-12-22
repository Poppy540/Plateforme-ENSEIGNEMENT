import "server-only";
import {
  formatsDates,
  reglagesDuDeploiement,
  type FormatsDates,
  type ReglagesAffichage,
} from "@/lib/dates";
import { avecVisiteur } from "./base";

// Fuseau et langue du pays du déploiement, lus une fois dans la table `pays` (importée depuis le pack) puis gardés
// en mémoire. Après l'import d'un autre pack, redémarrer l'application (comme après `pnpm base:fuseau`).

let enCours: Promise<ReglagesAffichage> | null = null;

export function reglagesAffichage(): Promise<ReglagesAffichage> {
  enCours ??= avecVisiteur(async (client) => {
    const { rows } = await client.query(
      "select code, fuseau_horaire as fuseau, langue_enseignement as langue, statut_pack as statut from pays",
    );
    return reglagesDuDeploiement(rows);
  }).catch((e: unknown) => {
    enCours = null; // nouvel essai à la prochaine page
    throw e;
  });
  return enCours;
}

/** Formats des dates et des heures du pays du déploiement. */
export async function formatsDuPays(): Promise<FormatsDates> {
  return formatsDates(await reglagesAffichage());
}
