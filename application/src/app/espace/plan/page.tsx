import type { Metadata } from "next";
import Link from "next/link";
import { BandeauHorsLigne } from "@/app/composants/hors-ligne";
import { exigerEleveActif } from "@/lib/serveur/acces-eleve";
import { etatAccordRapports } from "@/lib/serveur/rapports-parents";
import { planDeLEleve } from "@/lib/serveur/tuteur";
import { retirerRapports } from "./actions";
import { FormulairePlan, FormulairePreferences, FormulaireRapports } from "./formulaires";
import { formatsDuPays, reglagesAffichage } from "@/lib/serveur/affichage";

export const metadata: Metadata = { title: "Mon plan de révision" };

export default async function PagePlan() {
  const eleve = await exigerEleveActif();
  const dates = await formatsDuPays();
  const { locale } = await reglagesAffichage();
  const { preferences, dernier } = await planDeLEleve(eleve);
  const accord = await etatAccordRapports(eleve);

  return (
    <main className="conteneur">
      <p>
        <Link prefetch={false} href="/espace">
          ← Mon espace
        </Link>
      </p>
      <BandeauHorsLigne locale={locale} />
      <h1>Mon plan de révision</h1>
      <p className="note">
        Ton tuteur est une intelligence artificielle. Il regarde tes résultats et les chapitres à
        maîtriser avant, puis te propose au plus trois priorités. Il ne te compare à personne.
      </p>

      {dernier ? (
        <section>
          <h2>Ton plan ({dates.dateHeure(new Date(dernier.creeLe))})</h2>
          {dernier.priorites.length > 0 && (
            <ol>
              {dernier.priorites.map((p) => (
                <li key={p.chapitreId}>
                  {p.chapitreCode ? (
                    <Link href={`/catalogue/${p.unite}/${p.chapitreCode}`}>{p.titre}</Link>
                  ) : (
                    p.titre
                  )}{" "}
                  — {p.minutes} min. <span className="note">{p.raison}</span>
                </li>
              ))}
            </ol>
          )}
          {dernier.message.split("\n\n").map((paragraphe, i) => (
            <p key={i}>{paragraphe}</p>
          ))}
        </section>
      ) : (
        <p>Pas encore de plan : mets-le à jour ci-dessous.</p>
      )}

      <FormulairePlan />

      <h2>Rapports à mes parents</h2>
      <p className="note">
        Si ton parent ou tuteur l&apos;accepte, il reçoit chaque semaine un court rapport sur ta
        progression (jamais de comparaison avec d&apos;autres élèves). Toi comme lui pouvez arrêter
        à tout moment.
      </p>
      {accord === "aucun" && <FormulaireRapports />}
      {accord !== "aucun" && (
        <>
          <p role="status">
            {accord === "actif"
              ? "Ton parent reçoit les rapports."
              : "Demande envoyée : en attente de l'accord de ton parent."}
          </p>
          <form action={retirerRapports}>
            <button type="submit" className="secondaire">
              {accord === "actif" ? "Arrêter les rapports" : "Annuler la demande"}
            </button>
          </form>
        </>
      )}

      <h2>Mes préférences</h2>
      <FormulairePreferences
        minutes={preferences.minutesParJour}
        connexion={preferences.connexion}
        rappels={preferences.rappelsActifs}
        frequence={preferences.frequenceRappels}
      />
    </main>
  );
}
