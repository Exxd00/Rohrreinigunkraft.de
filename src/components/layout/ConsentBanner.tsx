"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CONSENT_KEY, getMeasurementChoice, saveMeasurementChoice, type MeasurementChoice } from "@/lib/gclid";

export default function ConsentBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const sync = () => setIsVisible(!getMeasurementChoice());
    const open = () => setIsVisible(true);
    const syncOtherTabs = (event: StorageEvent) => {
      if (event.key === CONSENT_KEY || event.key === null) sync();
    };
    sync();
    window.addEventListener("open-privacy-settings", open);
    window.addEventListener("storage", syncOtherTabs);
    return () => {
      window.removeEventListener("open-privacy-settings", open);
      window.removeEventListener("storage", syncOtherTabs);
    };
  }, []);

  if (!isVisible) return null;

  const choose = (choice: MeasurementChoice) => {
    saveMeasurementChoice(choice);
    window.dispatchEvent(new Event("measurement-choice-changed"));
    setIsVisible(false);
  };

  return (
    <aside
      className="fixed inset-x-3 bottom-3 z-[120] mx-auto max-w-3xl rounded-2xl border border-sky-200 bg-white/95 p-4 shadow-2xl backdrop-blur dark:border-slate-700 dark:bg-slate-900/95 md:flex md:items-center md:gap-5 md:p-5"
      aria-label="Cookie-Einstellungen"
    >
      <div className="flex-1">
        <p className="font-semibold text-slate-950 dark:text-white">
          Datenschutz-Einstellungen
        </p>
        <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-300">
          Mit Ihrer Zustimmung messen wir mit Google Analytics, welche Seiten
          und Kontaktwege genutzt werden. Für Google Ads ordnen wir Anzeigenklicks
          und Kampagnen Ihren Anfragen zu. Sie können auch ohne Messung anfragen
          und Ihre Auswahl unten auf der Seite ändern.
          Mehr dazu in unserer{" "}
          <Link
            href="/datenschutz"
            className="font-medium text-primary underline"
          >
            Datenschutzerklärung
          </Link>
          .
        </p>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2 md:mt-0 md:w-72">
        <button
          type="button"
          onClick={() => choose("rejected")}
          className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          Ablehnen
        </button>
        <button
          type="button"
          onClick={() => choose("accepted-v2")}
          className="rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-primary/90"
        >
          Zustimmen
        </button>
      </div>
    </aside>
  );
}
