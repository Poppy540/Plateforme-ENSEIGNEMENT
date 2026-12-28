"use client";

import { useActionState } from "react";
import { verifierCode } from "../actions";

export function FormulaireCode() {
  const [etat, action, enCours] = useActionState(verifierCode, undefined);
  return (
    <form action={action} className="formulaire">
      <label htmlFor="code">Code reçu (6 chiffres)</label>
      <input
        id="code"
        name="code"
        type="text"
        inputMode="numeric"
        autoComplete="one-time-code"
        // Seul champ de la page : prêt à recevoir le code (clavier, remplissage automatique du SMS ; ADR 0054).
        autoFocus
        pattern="[0-9 ]*"
        maxLength={7}
        required
        // Erreur reliée au champ (WCAG 3.3.1 ; ADR 0139) : le lecteur d'écran la redit en revenant sur le champ.
        aria-invalid={etat?.erreur ? true : undefined}
        aria-describedby={etat?.erreur ? "erreur-code" : undefined}
      />
      {etat?.erreur && (
        <p id="erreur-code" role="alert" className="erreur">
          {etat.erreur}
        </p>
      )}
      <button type="submit" disabled={enCours}>
        {enCours ? "Vérification…" : "Valider"}
      </button>
    </form>
  );
}
