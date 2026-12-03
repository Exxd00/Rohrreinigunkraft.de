import { ExternalLink } from "lucide-react";
import { company } from "@/data/company";

export default function Testimonials() {
  return (
    <section className="bg-white py-12 dark:bg-gray-900">
      <div className="container mx-auto max-w-4xl px-4 text-center">
        <h2 className="mb-3 text-2xl font-bold text-gray-900 dark:text-white md:text-3xl">
          Erfahrungen mit Rohrreinigung Kraft
        </h2>
        <p className="mb-5 text-gray-600 dark:text-gray-300">
          Die einzelnen Bewertungen, ihr Datum und die aktuelle Gesamtbewertung finden Sie im Google-Profil.
        </p>
        <a
          href={company.googleReviewsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 font-semibold text-primary underline underline-offset-4"
        >
          Bewertungen auf Google ansehen <ExternalLink aria-hidden="true" className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}
