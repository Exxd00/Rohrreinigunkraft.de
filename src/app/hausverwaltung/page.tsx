import TrackedPhoneLink from "@/components/ui/tracked-phone-link";
import VideoShowcase from "@/components/home/VideoShowcase";
import { Metadata } from "next";
import Link from "next/link";
import {
  Phone,
  Building2,
  Users,
  Store,
  Home,
  CheckCircle,
  Clock,
  FileText,
  Shield,
  ArrowRight,
  Calendar,
  MessageSquare,
  Zap,
  Euro
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { company } from "@/data/company";

export const metadata: Metadata = {
  alternates: { canonical: "https://rohrreinigung-kraft.de/hausverwaltung" },
  title: "Rohrreinigung für Hausverwaltungen & Gewerbe | Festpreise & Rahmenverträge",
  description: "B2B-Service für Hausverwaltungen, WEG & Gewerbe. Wartung ab 29 € pro Einheit und Monat. Vereinbaren Sie Zugang, Einsatzumfang und Dokumentation für Ihre Objekte.",
};

const targetGroups = [
  {
    icon: Building2,
    title: "Hausverwaltungen",
    description: "Zugang, Freigabe und Dokumentation für jedes Objekt abstimmen",
    benefits: [
      "Prioritäts-Notdienst nach Vereinbarung",
      "Dokumentation für WEG-Versammlungen",
      "Rahmenverträge mit Festkonditionen",
      "Kontakt für Rückfragen festlegen",
    ],
  },
  {
    icon: Users,
    title: "WEG & Eigentümer­gemeinschaften",
    description: "Wartung und Reparatur gemeinsam mit der Verwaltung planen",
    benefits: [
      "Koordinierte Termine für alle Einheiten",
      "Sammelrechnung oder Einzelabrechnung",
      "Protokolle für die Eigentümerversammlung",
      "Regelmäßige Wartungsplanung",
    ],
  },
  {
    icon: Store,
    title: "Gewerbe & Gastronomie",
    description: "Arbeiten mit Ihren Öffnungs- und Produktionszeiten abstimmen",
    benefits: [
      "Wunschtermin bei der Anfrage nennen",
      "Wartungsumfang und erforderliche Nachweise abstimmen",
      "Zugang zur Anlage vorab klären",
      "Regelmäßige Präventiv-Reinigung",
    ],
  },
  {
    icon: Home,
    title: "Immobilien­betreuung",
    description: "Zuverlässiger Partner für Ihre Objekte in Nürnberg und Umgebung",
    benefits: [
      "Einsatztermin nach Vereinbarung",
      "Transparente Abrechnung",
      "Ein Ansprechpartner für alle Objekte",
      "Flexible Terminvereinbarung",
    ],
  },
];

// Concrete B2B pricing packages
const b2bPackages = [
  {
    name: "Einzelauftrag",
    subtitle: "Bei Bedarf",
    icon: Zap,
    features: [
      "Keine Bindung",
      "Kostenlose Ersteinschätzung vor Ort",
      "Festpreis vor Arbeitsbeginn",
      "Dokumentation auf Wunsch",
      "Zahlungsweise vorab klären",
    ],
    pricing: "Reguläre Preise",
    pricingNote: "Ab 79€ je nach Aufwand",
    recommended: false
  },
  {
    name: "Rahmenvertrag",
    subtitle: "5+ Objekte",
    icon: FileText,
    features: [
      "10 % Rabatt für die im Vertrag vereinbarten Einsätze",
      "Priorität für Störungen vereinbaren",
      "Persönlicher Ansprechpartner",
      "Monatliche Sammelrechnung",
      "Umfang der jährlichen Inspektion vereinbaren",
    ],
    pricing: "10 % Vertragsrabatt",
    pricingNote: "Geltungsbereich laut Rahmenangebot",
    recommended: true
  },
  {
    name: "Wartungsvertrag",
    subtitle: "Präventiv",
    icon: Calendar,
    features: [
      "Regelmäßige Wartungstermine",
      "Wiederkehrende Störungen je Objekt dokumentieren",
      "Festpreis pro Einheit/Monat",
      "Umfang kleiner Reparaturen im Angebot klären",
      "Bereitschaftszeiten im Vertrag festlegen",
    ],
    pricing: "Ab 29€",
    pricingNote: "pro Einheit / Monat",
    recommended: false
  },
];

const process = [
  {
    step: 1,
    title: "Erstgespräch",
    description: "Wir besprechen Ihre Objektstruktur und Anforderungen. Kostenlos und unverbindlich.",
  },
  {
    step: 2,
    title: "Individuelles Angebot",
    description: "Sie erhalten ein transparentes Angebot mit allen Konditionen. Keine versteckten Kosten.",
  },
  {
    step: 3,
    title: "Vertragsabschluss",
    description: "Vor dem Abschluss stimmen wir Laufzeit, Kündigung und Leistungsumfang mit Ihnen ab.",
  },
  {
    step: 4,
    title: "Laufende Betreuung",
    description: "Zu jedem Objekt halten wir Zugang, vereinbarte Leistungen und die zuständige Kontaktperson fest.",
  },
];

export default function HausverwaltungPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-24 md:pt-28 pb-12 md:pb-16 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            {/* Breadcrumb */}
            <div className="flex items-center justify-center gap-1.5 text-xs text-white/50 mb-4">
              <Link href="/" className="hover:text-primary">Startseite</Link>
              <span>/</span>
              <span className="text-white/70">Für Hausverwaltungen & Gewerbe</span>
            </div>

            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/20 border border-primary/30 rounded-full mb-6">
              <Building2 className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">B2B-Service für Nürnberg und Umgebung</span>
            </div>

            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              Rohrreinigung für{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-cyan-400">
                Hausverwaltungen & Gewerbe
              </span>
            </h1>
            <p className="text-lg md:text-xl text-white/80 mb-4 max-w-2xl mx-auto">
              Akute Störung, wiederkehrender Rückstau oder planbare Wartung:
              Wir stimmen Einsatz, Zugang und Dokumentation mit Ihnen ab.
            </p>
            <p className="text-white/60 mb-8">
              Ein Ansprechpartner für Ihre Abwasserleitungen – in Nürnberg und Umgebung.
            </p>

            {/* Trust badges */}
            <div className="flex flex-wrap justify-center gap-3 mb-8">
              <div className="flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full">
                <Shield className="w-4 h-4 text-emerald-400" />
                <span className="text-sm font-medium">Rahmenverträge</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full">
                <Clock className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium">Termine nach Abstimmung</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full">
                <Euro className="w-4 h-4 text-emerald-400" />
                <span className="text-sm font-medium">Wartung ab 29 €/Einheit und Monat</span>
              </div>
            </div>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/kontakt?type=b2b">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white h-14 px-8 shadow-lg">
                  <MessageSquare className="w-5 h-5 mr-2" />
                  Angebot anfragen
                </Button>
              </Link>
              <TrackedPhoneLink source="hausverwaltung_hero" href={`tel:${company.contact.phone}`}>
                <button className="h-14 px-8 border-2 border-white/30 text-white hover:bg-white/10 rounded-xl transition-colors flex items-center justify-center font-semibold">
                  <Phone className="w-5 h-5 mr-2" />
                  {company.contact.phoneDisplay}
                </button>
              </TrackedPhoneLink>
            </div>
          </div>
        </div>
      </section>
      <VideoShowcase />

      {/* B2B Packages - Clear Pricing */}
      <section className="py-12 md:py-16 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-3">
              Klare Konditionen für Hausverwaltungen & Gewerbe
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
              Vergleichen Sie Einzelauftrag, Rahmenvertrag und regelmäßige Wartung. Ihr Angebot nennt die Leistungen und den vereinbarten Preis.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {b2bPackages.map((pkg) => {
              const Icon = pkg.icon;
              return (
                <div
                  key={pkg.name}
                  className={`relative bg-white dark:bg-gray-800 rounded-2xl p-6 border-2 transition-all hover:shadow-lg ${
                    pkg.recommended
                      ? 'border-primary shadow-lg shadow-primary/10'
                      : 'border-gray-100 dark:border-gray-700'
                  }`}
                >
                  {pkg.recommended && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary text-white text-xs font-bold rounded-full">
                      Für mehrere Objekte
                    </div>
                  )}

                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
                    pkg.recommended ? 'bg-primary/20' : 'bg-gray-100 dark:bg-gray-700'
                  }`}>
                    <Icon className={`w-6 h-6 ${pkg.recommended ? 'text-primary' : 'text-gray-600 dark:text-gray-400'}`} />
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                    {pkg.name}
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                    {pkg.subtitle}
                  </p>

                  <div className="mb-4 pb-4 border-b border-gray-100 dark:border-gray-700">
                    <p className="text-2xl font-bold text-primary">{pkg.pricing}</p>
                    <p className="text-xs text-gray-500">{pkg.pricingNote}</p>
                  </div>

                  <ul className="space-y-2 mb-6">
                    {pkg.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-sm">
                        <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Link href="/kontakt?type=b2b">
                    <Button className={`w-full ${
                      pkg.recommended
                        ? 'bg-primary hover:bg-primary/90 text-white'
                        : 'bg-gray-100 hover:bg-gray-200 text-gray-900 dark:bg-gray-700 dark:text-white'
                    }`}>
                      Mehr erfahren
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Target Groups */}
      <section className="py-12 md:py-16 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-3">
              Für welche Objekte Sie anfragen können
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
              Maßgeschneiderte Lösungen für jeden Bedarf
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {targetGroups.map((group) => {
              const Icon = group.icon;
              return (
                <div
                  key={group.title}
                  className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-6 md:p-8 hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center shrink-0">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                        {group.title}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {group.description}
                      </p>
                    </div>
                  </div>
                  <ul className="space-y-2">
                    {group.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                        <span className="text-sm text-gray-700 dark:text-gray-300">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-12 md:py-16 bg-gray-50 dark:bg-gray-800/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-3">
              In 4 Schritten zum Rahmenvertrag
            </h2>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="relative">
              {/* Connection Line */}
              <div className="absolute left-6 top-8 bottom-8 w-0.5 bg-primary/20 hidden md:block" />

              <div className="space-y-6">
                {process.map((item) => (
                  <div key={item.step} className="flex gap-4 md:gap-6">
                    <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center shrink-0 text-white font-bold relative z-10">
                      {item.step}
                    </div>
                    <div className="flex-1 pt-2">
                      <h3 className="font-bold text-gray-900 dark:text-white mb-1">
                        {item.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 md:py-16 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Bereit für professionellen Service?
          </h2>
          <p className="mb-8 text-gray-300 max-w-xl mx-auto">
            Sprechen Sie mit uns über Ihre Anforderungen.
            Nennen Sie uns die Objektadresse, den betroffenen Anschluss und den gewünschten Zeitraum.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/kontakt?type=b2b">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white h-14 px-8 shadow-lg">
                <MessageSquare className="w-5 h-5 mr-2" />
                Angebot anfragen
              </Button>
            </Link>
            <TrackedPhoneLink source="hausverwaltung_bottom_cta" href={`tel:${company.contact.phone}`}>
              <button className="h-14 px-8 border-2 border-white/30 text-white hover:bg-white/10 rounded-xl transition-colors flex items-center justify-center font-semibold">
                <Phone className="w-5 h-5 mr-2" />
                Direkt anrufen: {company.contact.phoneDisplay}
              </button>
            </TrackedPhoneLink>
          </div>
        </div>
      </section>
    </>
  );
}
