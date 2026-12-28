"use client";

import { useActionState } from "react";
import { demanderCode } from "./actions";

export function FormulaireConnexion() {
  const [etat, action, enCours] = useActionState(demanderCode, undefined);
  return (
    <form action={action} className="formulaire">
      <label htmlFor="identifiant">Ton numéro de téléphone (ou ton email)</label>
      <input
        id="identifiant"
        name="identifiant"
        type="text"
        inputMode="tel"
        autoComplete="tel"
        placeholder="+ indicatif du pays, puis le numéro"
        required
        // Erreur reliée au champ (WCAG 3.3.1 ; ADR 0139) : le lecteur d'écran la redit en revenant sur le champ.
        aria-invalid={etat?.erreur ? true : undefined}
        aria-describedby={etat?.erreur ? "erreur-identifiant" : undefined}
      />
      {etat?.erreur && (
        <p id="erreur-identifiant" role="alert" className="erreur">
          {etat.erreur}
        </p>
      )}
      <button type="submit" disabled={enCours}>
        {enCours ? "Envoi…" : "Recevoir un code"}
      </button>
    </form>
  );
}
