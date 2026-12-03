import TrackedPhoneLink from "@/components/ui/tracked-phone-link";
import { getFAQById } from "@/data/faq-database";

import VideoShowcase from "@/components/home/VideoShowcase";
import { Metadata } from "next";
import Link from "next/link";
import {
  Phone,
  HelpCircle,
  Euro,
  Clock,
  Shield,
  AlertTriangle,
  Wrench,
  Camera,
  Building2,
  MapPin,
  ChevronDown,
  Search,
  CheckCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { company } from "@/data/company";

export const metadata: Metadata = {
  alternates: { canonical: "https://rohrreinigung-kraft.de/faq" },
  title: "FAQ Rohrreinigung | Häufige Fragen zu Preisen, Ablauf & Notdienst",
  description: "Alle Antworten zu Rohrreinigung: Was kostet es? Wie lange dauert es? Wann brauche ich einen Notdienst? ✓ Ehrliche Antworten ✓ Keine Verkaufsfloskeln",
};

interface PageQuestion {
  question: string;
  answer: string;
  shortAnswer: string;
  verificationId?: string;
}

function sharedQuestion(id: string, purpose?: "verification"): PageQuestion {
  const item = getFAQById(id);
  if (!item) throw new Error(`Missing FAQ entry: ${id}`);
  return {
    question: item.question,
    answer: item.fullAnswer,
    shortAnswer: item.shortAnswer,
    verificationId: purpose === "verification" ? item.id : undefined,
  };
}

const faqCategories = [
  {
    id: "kosten",
    title: "Kosten & Preise",
    icon: Euro,
    color: "emerald",
    questions: [
      sharedQuestion("kosten-1"),
      sharedQuestion("kosten-2"),
      sharedQuestion("kosten-3"),
      sharedQuestion("kosten-11"),
      sharedQuestion("kosten-5"),
      sharedQuestion("kosten-4"),
      sharedQuestion("kosten-7"),
      sharedQuestion("rechnung-pruefen", "verification"),
      sharedQuestion("kosten-8"),
    ]
  },
  {
    id: "ablauf",
    title: "Ablauf & Dauer",
    icon: Clock,
    color: "primary",
    questions: [
      sharedQuestion("ablauf-2"),
      sharedQuestion("ablauf-1"),
      sharedQuestion("termin-pruefen", "verification"),
      sharedQuestion("ablauf-4"),
      sharedQuestion("ablauf-3"),
      sharedQuestion("garantie-3"),
    ]
  },
  {
    id: "notfall",
    title: "Notfälle & Dringlichkeit",
    icon: AlertTriangle,
    color: "red",
    questions: [
      sharedQuestion("notfall-3"),
      {
        question: "Was soll ich tun, wenn es im Haus nach Gas riecht?",
        answer: "Bei Verdacht auf austretendes Erdgas vermeiden Sie offene Flammen und betätigen Sie keine elektrischen Schalter. Warnen Sie andere durch Klopfen, verlassen Sie das Gebäude und rufen Sie erst draußen den Entstördienst Ihres Gasnetzbetreibers an. Bei akuter Gefahr wählen Sie draußen den Notruf 112.",
        shortAnswer: "Verlassen Sie das Gebäude. Rufen Sie den Gasnetzbetreiber von draußen an, bei akuter Gefahr die 112."
      },
      sharedQuestion("notfall-2"),
      sharedQuestion("ablauf-6"),
      {
        question: "Kann ich morgen anrufen, wenn es nicht so dringend ist?",
        answer: "Natürlich. Wenn keine akute Gefahr besteht (kein Überlauf, Toilette noch nutzbar), können Sie auch tagsüber anrufen. Den passenden Termin und mögliche Zuschläge besprechen wir vorab.",
        shortAnswer: "Ja, wenn kein Überlauf droht. Fragen Sie einen regulären Termin an."
      },
      {
        question: "Übernimmt die Versicherung die Kosten?",
        answer: "Das hängt von Ihrer Versicherung ab. Wir erstellen auf Wunsch eine detaillierte Dokumentation mit Fotos und Bericht, die Sie bei Ihrer Versicherung einreichen können.",
        shortAnswer: "Abhängig von Ihrer Police. Wir liefern Dokumentation für Versicherungsansprüche."
      },
    ]
  },
  {
    id: "technik",
    title: "Technik & Methoden",
    icon: Wrench,
    color: "blue",
    questions: [
      sharedQuestion("service-3"),
      sharedQuestion("service-2"),
      {
        question: "Kann eine Hochdruckspülung meine Rohre beschädigen?",
        answer: "Der Zustand der Leitung beeinflusst das Risiko. Vor der Spülung werden Material und bekannte Schäden berücksichtigt und das Vorgehen mit Ihnen besprochen.",
        shortAnswer: "Druck und Verfahren richten sich nach dem Leitungszustand."
      },
      {
        question: "Funktioniert das bei allen Rohrtypen?",
        answer: "Kunststoff, Guss und Steinzeug haben unterschiedliche Eigenschaften. Ob Spirale, Spülung oder Kamera sinnvoll sind, hängt auch von Schäden und Zugänglichkeit ab.",
        shortAnswer: "Wir klären die Eignung für das jeweilige Rohr."
      },
    ]
  },
  {
    id: "probleme",
    title: "Typische Probleme",
    icon: HelpCircle,
    color: "amber",
    questions: [
      {
        question: "Was verursacht eine verstopfte Toilette?",
        answer: "Die häufigsten Ursachen: 1) Zu viel Toilettenpapier, 2) Feuchttücher (auch 'spülbare' verstopfen!), 3) Hygieneartikel, 4) Fremdkörper (Kinderspielzeug). Tipp: Nur Toilettenpapier und menschliche Ausscheidungen gehören ins WC.",
        shortAnswer: "Zu viel Papier, Feuchttücher, Hygieneartikel, Fremdkörper. Nur Toilettenpapier ins WC!"
      },
      sharedQuestion("probleme-2"),
      {
        question: "Warum kommt die Verstopfung immer wieder?",
        answer: "Wiederkehrende Verstopfungen deuten auf ein tieferliegendes Problem hin: Wurzeleinwuchs, Rohrversatz, Ablagerungen im Hauptkanal. Eine Kamera-Inspektion kann Hinweise auf die Ursache im zugänglichen Abschnitt liefern.",
        shortAnswer: "Tieferes Problem (Wurzeln, Rohrversatz, Hauptkanal). Kamera-Inspektion empfohlen."
      },
      sharedQuestion("notfall-8"),
      {
        question: "Was ist ein Rückstau?",
        answer: "Rückstau entsteht, wenn Abwasser nicht abfließen kann und zurückdrückt – z.B. aus Bodenabläufen im Keller. Das ist ein Notfall, da Wasserschäden drohen. Ursache ist meist eine Verstopfung im Hauptkanal.",
        shortAnswer: "Abwasser drückt zurück (Keller). Notfall! Meist Verstopfung im Hauptkanal."
      },
    ]
  },
  {
    id: "b2b",
    title: "Für Geschäftskunden",
    icon: Building2,
    color: "purple",
    questions: [
      sharedQuestion("b2b-1"),
      sharedQuestion("b2b-2"),
      sharedQuestion("b2b-8"),
      sharedQuestion("b2b-3"),
    ]
  },
  {
    id: "service",
    title: "Service & Garantie",
    icon: Shield,
    color: "emerald",
    questions: [
      sharedQuestion("garantie-1"),
      sharedQuestion("garantie-2"),
      sharedQuestion("ablauf-9"),
      {
        question: "Wie kläre ich besondere Anforderungen an die Ausführung?",
        answer: "Wenn Ihr Auftrag einen bestimmten Nachweis oder eine besondere Qualifikation erfordert, geben Sie uns dies bei der Anfrage an. Vor der Beauftragung klären wir Ausführung und Unterlagen.",
        shortAnswer: "Teilen Sie uns mit, welchen Nachweis Sie benötigen."
      },
    ]
  },
  {
    id: "region",
    title: "Servicegebiet",
    icon: MapPin,
    color: "primary",
    questions: [
      sharedQuestion("region-1"),
      sharedQuestion("region-2"),
      {
        question: "Was hilft bei einer Anfrage zu einem älteren Gebäude?",
        answer: "Vorhandene Leitungspläne, frühere Befunde oder eine Beschreibung der letzten Verstopfung helfen bei der Vorbereitung.",
        shortAnswer: "Nennen Sie Rohrmaterial und bekannte Vorschäden, soweit sie Ihnen vorliegen."
      },
    ]
  },
];

export default function FAQPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-24 md:pt-28 pb-12 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            {/* Breadcrumb */}
            <div className="flex items-center justify-center gap-1.5 text-xs text-white/50 mb-4">
              <Link href="/" className="hover:text-primary">Startseite</Link>
              <span>/</span>
              <span className="text-white/70">Häufige Fragen</span>
            </div>

            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              Häufige Fragen zur{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-cyan-400">
                Rohrreinigung
              </span>
            </h1>
            <p className="text-lg text-white/80 mb-8">
              Was kostet der Einsatz? Was können Sie bis zur Ankunft tun?
              Hier finden Sie Antworten zu Preisen, Ablauf und unseren Leistungen.
            </p>

            {/* Quick Links */}
            <div className="flex flex-wrap justify-center gap-2">
              {faqCategories.map((category) => (
                <a
                  key={category.id}
                  href={`#${category.id}`}
                  className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-full text-sm font-medium transition-colors"
                >
                  {category.title}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
      <VideoShowcase />

      {/* FAQ Content */}
      <section className="py-12 md:py-16 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {faqCategories.map((category) => {
              const Icon = category.icon;
              return (
                <div key={category.id} id={category.id} className="mb-12 scroll-mt-24">
                  {/* Category Header */}
                  <div className="flex items-center gap-3 mb-6">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      category.color === 'emerald' ? 'bg-emerald-100 dark:bg-emerald-900/30' :
                      category.color === 'primary' ? 'bg-primary/20' :
                      category.color === 'red' ? 'bg-red-100 dark:bg-red-900/30' :
                      category.color === 'blue' ? 'bg-blue-100 dark:bg-blue-900/30' :
                      category.color === 'amber' ? 'bg-amber-100 dark:bg-amber-900/30' :
                      category.color === 'purple' ? 'bg-purple-100 dark:bg-purple-900/30' :
                      'bg-gray-100 dark:bg-gray-800'
                    }`}>
                      <Icon className={`w-6 h-6 ${
                        category.color === 'emerald' ? 'text-emerald-600' :
                        category.color === 'primary' ? 'text-primary' :
                        category.color === 'red' ? 'text-red-600' :
                        category.color === 'blue' ? 'text-blue-600' :
                        category.color === 'amber' ? 'text-amber-600' :
                        category.color === 'purple' ? 'text-purple-600' :
                        'text-gray-600'
                      }`} />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                      {category.title}
                    </h2>
                  </div>

                  {/* Questions */}
                  <div className="space-y-4">
                    {category.questions.map((faq: PageQuestion) => (
                      <details
                        key={faq.question}
                        open={faq.verificationId ? true : undefined}
                        className="group bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 overflow-hidden"
                      >
                        <summary className="flex items-center justify-between p-5 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700/50 transition-colors list-none">
                          <h3 className="font-semibold text-gray-900 dark:text-white pr-4">
                            {faq.question}
                          </h3>
                          <ChevronDown className="w-5 h-5 text-gray-400 group-open:rotate-180 transition-transform shrink-0" />
                        </summary>
                        <div
                          id={faq.verificationId}
                          tabIndex={faq.verificationId ? -1 : undefined}
                          className="scroll-mt-48 px-5 pb-5 pt-2"
                        >
                          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                            {faq.answer}
                          </p>
                          {/* Short answer for AEO */}
                          <div className="mt-3 p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg border border-emerald-100 dark:border-emerald-900/30">
                            <p className="text-sm text-emerald-700 dark:text-emerald-400">
                              <strong>Kurz:</strong> {faq.shortAnswer}
                            </p>
                          </div>
                          {faq.verificationId && (
                            <Link href="/impressum" className="mt-3 inline-block text-sm font-medium text-primary underline underline-offset-4">
                              Telefonnummer im Impressum prüfen
                            </Link>
                          )}
                        </div>
                      </details>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Still have questions CTA */}
      <section className="py-12 md:py-16 bg-gray-50 dark:bg-gray-800/50">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <HelpCircle className="w-12 h-12 text-primary mx-auto mb-4" />
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Ihre Frage nicht dabei?
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-8">
              Rufen Sie uns an. Wir beantworten Ihre Fragen gerne persönlich – kostenlos und unverbindlich.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <TrackedPhoneLink source="faq_cta" href={`tel:${company.contact.phone}`}>
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white h-14 px-8 shadow-lg">
                  <Phone className="w-5 h-5 mr-2" />
                  {company.contact.phoneDisplay}
                </Button>
              </TrackedPhoneLink>
              <Link href="/kontakt">
                <Button size="lg" variant="outline" className="h-14 px-8">
                  Nachricht schreiben
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Schema.org FAQ Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": faqCategories.flatMap(category =>
              category.questions.map(faq => ({
                "@type": "Question",
                "name": faq.question,
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": `${faq.shortAnswer} ${faq.answer}`
                }
              }))
            )
          })
        }}
      />
    </>
  );
}
