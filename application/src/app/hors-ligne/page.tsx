import type { Metadata } from "next";
import { reglagesAffichage } from "@/lib/serveur/affichage";
import { ChapitresGardes } from "../composants/hors-ligne";

export const metadata: Metadata = { title: "Pas de connexion" };

// Page servie par le service worker quand le réseau manque et que la page demandée n'est pas enregistrée.
export default async function PageHorsLigne() {
  const { locale } = await reglagesAffichage();
  return (
    <main className="conteneur">
      <h1>Pas de connexion</h1>
      <p>
        Cette page n&apos;est pas enregistrée sur ton appareil. Tu peux relire les pages déjà
        ouvertes ces 7 derniers jours (chapitres, mes cours, plan de révision, corrections de quiz)
        :
      </p>
      <ChapitresGardes locale={locale} />
      <p className="note">Dès que le réseau revient, recharge la page.</p>
    </main>
  );
}
