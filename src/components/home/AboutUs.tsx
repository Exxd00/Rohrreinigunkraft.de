"use client";

import TrackedPhoneLink from "@/components/ui/tracked-phone-link";

import { MapPin, Phone } from "lucide-react";
import Image from "next/image";
import { company } from "@/data/company";

export default function AboutUs() {
  return (
    <section id="about" className="scroll-mt-24 py-16 md:py-24 bg-gradient-to-b from-gray-50 to-white dark:from-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <div>
              <h2 className="mb-5 text-3xl font-bold text-gray-900 dark:text-white md:text-4xl">
                Rohrreinigung aus Nürnberg-Glockenhof
              </h2>
              <p className="mb-4 text-lg text-gray-700 dark:text-gray-300">
                Unsere Erfahrung aus der Rohrreinigung hilft uns, die Ursache einzugrenzen. Läuft nur Ihre Küchenspüle schlecht ab oder staut sich das Wasser auch in der Dusche? Diese Information hilft uns schon beim ersten Gespräch.
              </p>
              <p className="text-gray-600 dark:text-gray-400">
                Für Privatkunden, Hausverwaltungen und Gewerbe klären wir am Telefon den Zugang zur Leitung.
                Vor Ort besprechen wir mit Ihnen, welche Reinigung infrage kommt und was sie kostet.
              </p>
              <div className="mt-6 flex items-start gap-3 text-gray-700 dark:text-gray-300">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <h3 className="font-semibold">Unser Standort</h3>
                  <p>{company.address.fullAddress}</p>
                </div>
              </div>
            </div>
            <Image
              src="/work/mitarbeiter.jpg"
              alt="Ein Mann führt einen Schlauch in ein freiliegendes Rohr am Haus ein"
              width={843}
              height={853}
              className="h-auto w-full rounded-2xl object-cover shadow-xl"
            />
          </div>

          {/* Bottom CTA */}
          <div className="mt-16 text-center">
            <div className="inline-flex flex-col sm:flex-row items-center gap-4 p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700">
              <div className="text-center sm:text-left">
                <p className="text-gray-600 dark:text-gray-400 mb-1">
                  Haben Sie Fragen? Rufen Sie uns an.
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-500">
                  Kostenlose Beratung – ohne Verpflichtung.
                </p>
              </div>
              <TrackedPhoneLink source="about_home" href={`tel:${company.contact.phone}`}>
                <button className="flex items-center gap-2 px-6 py-3 bg-primary text-white font-semibold rounded-xl hover:bg-primary/90 transition-colors shadow-lg shadow-primary/30">
                  <Phone className="w-5 h-5" />
                  {company.contact.phoneDisplay}
                </button>
              </TrackedPhoneLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
