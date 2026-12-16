"use client";

import { useEffect } from "react";

/** Hibahatár: ha egy admin oldal adatai nem töltődnek be, a felület többi része működik tovább. */
export default function AdminError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <div role="alert" className="rounded-lg border border-alert/40 px-6 py-8">
      <h2 className="font-serif text-2xl text-forest">Ezt a nézetet most nem sikerült betölteni.</h2>
      <p className="mt-2 max-w-xl text-sm text-ink-soft">
        Valószínűleg átmeneti hiba az adatbázis elérésében. Próbáld újra; ha nem múlik el, a hiba azonosítója segít a
        kivizsgálásban.
      </p>
      {error.digest && <p className="mt-2 font-mono text-xs text-ink-soft">Azonosító: {error.digest}</p>}
      <button
        onClick={reset}
        className="mt-5 rounded-md border border-forest px-4 py-2 text-sm text-forest transition-colors duration-300 hover:border-gold hover:bg-gold-soft/40"
      >
        Újrapróbálom
      </button>
    </div>
  );
}
