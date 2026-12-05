import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Seite nicht gefunden | Rohrreinigung Kraft Nürnberg",
  description: "Weiter zu den Leistungen und zum Kontakt von Rohrreinigung Kraft in Nürnberg.",
};

export default function NotFound() {
  return (
    <section aria-labelledby="missing-page-title" className="min-h-screen bg-slate-950 px-5 pb-20 pt-24 text-white sm:pt-36">
      <div className="mx-auto max-w-2xl">
        <p className="mb-2 text-sm font-semibold text-sky-300">Fehler 404</p>
        <h1 id="missing-page-title" className="text-3xl font-bold tracking-tight sm:text-5xl">
          Seite nicht gefunden
        </h1>
        <p className="mt-4 max-w-lg leading-relaxed text-slate-200">
          Unter dieser Adresse ist keine Seite verfügbar. Hier finden Sie unsere Leistungen oder erreichen uns direkt.
        </p>
        <nav aria-label="Weiterführende Links" className="mt-5">
          <div className="flex flex-col gap-2 sm:flex-row sm:gap-3">
            <Link href="/leistungen" className="rounded-lg bg-sky-300 px-5 py-3 text-center font-semibold text-slate-950 hover:bg-sky-200">
              Leistungen ansehen
            </Link>
            <Link href="/kontakt" className="rounded-lg border border-slate-500 px-5 py-3 text-center font-semibold text-white hover:bg-slate-800">
              Kontakt aufnehmen
            </Link>
          </div>
          <Link href="/" className="mt-2 inline-flex min-h-11 items-center text-sm text-sky-200 underline underline-offset-4 hover:text-white">
            Zur Startseite
          </Link>
        </nav>
      </div>
    </section>
  );
}
