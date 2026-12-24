// Lien HTML simple plutôt que `Link` : la page introuvable fait partie de la racine, et `Link` y ajoutait son code
// aux fichiers communs à toutes les pages, en double de celui des pages (Jalon 30, ADR 0136).
export default function PageIntrouvable() {
  return (
    <main className="conteneur">
      <h1>Page introuvable</h1>
      <p>Cette page n&apos;existe pas ou n&apos;est pas accessible.</p>
      <p>
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- voulu : 3 Ko de moins sur chaque page (ADR 0136) */}
        <a href="/">Retour à l&apos;accueil</a>
      </p>
    </main>
  );
}
