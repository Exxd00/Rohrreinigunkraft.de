import { cameraReportPriceFrom } from "./assessment-pricing";

/**
 * نظام الباقات الشامل - Rohrreinigung Kraft
 * 8 باقات مصممة حسب نية العميل ومشكلته
 */

export interface Package {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  icon: string;
  color: "red" | "amber" | "blue" | "emerald" | "purple" | "slate" | "cyan" | "orange";

  // متى تستخدم هذه الباقة؟
  intent: "notfall" | "diagnose" | "standard" | "komplett" | "wiederkehrend" | "hausverwaltung" | "gewerbe" | "wartung";
  whenToUse: string;
  idealFor: string[];

  // التسعير
  priceFrom: number;
  priceTypical: string;
  pricingNote: string;

  // ماذا تشمل؟
  includes: string[];
  notIncluded: string[];

  outcome: string;

  // الوقت
  duration: string;
  responseTime?: string;

  // للعرض
  popular: boolean;
  badge?: string;
  cta: {
    text: string;
    urgency: string;
  };

  // الربط
  linkedServices: string[];
}

export const packages: Package[] = [
  // 1. Notdiensteinsatz - للطوارئ
  {
    id: "notfall",
    slug: "notfall-soforthilfe",
    name: "Notdiensteinsatz",
    subtitle: "Wenn es jetzt sein muss",
    icon: "Zap",
    color: "red",

    intent: "notfall",
    whenToUse: "Wasser steht, Toilette überläuft, Abwasser tritt aus – Sie brauchen JETZT Hilfe.",
    idealFor: [
      "Toilette überläuft",
      "Wasser steht im Keller",
      "Abwasser tritt aus",
      "Starke Geruchsbelästigung",
      "Kein Abfluss mehr möglich"
    ],

    priceFrom: 99,
    priceTypical: "120-180",
    pricingNote: "Nachts +40€, Wochenende +30€ – wird AM TELEFON gesagt",

    includes: [
      "Dringlichkeit und Termin abstimmen",
      "Betroffene Anschlüsse eingrenzen",
      "Reinigungsverfahren nach Befund wählen",
      "Ergebnis mit Ihnen besprechen"
    ],
    notIncluded: [
      "Kamera-Inspektion (optional +50€)",
      "Ursachenanalyse (optional +80€)",
      "Präventionsberatung"
    ],

    outcome: "Sie erfahren, welcher Anschluss bearbeitet wurde.",

    duration: "20-60 Min",
    responseTime: "Nach Vereinbarung",

    popular: false,
    badge: "Dringender Einsatz",
    cta: {
      text: "Jetzt Notdienst rufen",
      urgency: "Verfügbarkeit telefonisch klären"
    },

    linkedServices: ["rohrreinigung-notdienst", "toilette-verstopft", "toilette-laeuft-ueber", "keller-ueberflutet"]
  },

  // 2. Diagnose-Paket - للتشخيص
  {
    id: "diagnose",
    slug: "diagnose-paket",
    name: "Kamerabefahrung mit Befundbericht",
    subtitle: "Erst verstehen, dann entscheiden",
    icon: "Camera",
    color: "amber",

    intent: "diagnose",
    whenToUse: "Sie möchten die Ursache einer Störung im Rohr dokumentieren lassen.",
    idealFor: [
      "Wiederkehrende Verstopfungen",
      "Unklare Ursache",
      "Vor einem Hauskauf",
      "Verdacht auf Rohrschaden",
      "Dokumentation für Versicherung/Vermieter"
    ],

    priceFrom: cameraReportPriceFrom,
    priceTypical: String(cameraReportPriceFrom),
    pricingNote: "Preis vor Beauftragung",

    includes: [
      "HD-Kamerabefahrung",
      "Sie sehen das Problem SELBST auf dem Bildschirm",
      "Foto-/Video-Dokumentation (per E-Mail)",
      "Schriftlicher Befundbericht",
      "Klare Handlungsempfehlung",
      "Weitere Schritte nach Befund"
    ],
    notIncluded: [
      "Reinigung (kann sofort dazu gebucht werden)",
      "Reparatur/Sanierung"
    ],

    outcome: "Schriftlicher Befundbericht für Ihre Unterlagen.",

    duration: "30-60 Min",

    popular: false,
    badge: "Mit Video",
    cta: {
      text: "Kamerabefahrung anfragen",
      urgency: "Termin telefonisch abstimmen"
    },

    linkedServices: ["kamera-inspektion", "kanalinspektion", "dichtheitspruefung", "leckortung"]
  },

  // 3. Standard-Reinigung - للمشاكل البسيطة
  {
    id: "standard",
    slug: "standard-reinigung",
    name: "Standard-Reinigung",
    subtitle: "Das Problem lösen",
    icon: "Droplets",
    color: "blue",

    intent: "standard",
    whenToUse: "Abfluss läuft langsam oder gar nicht – Sie wollen es einfach gelöst haben.",
    idealFor: [
      "Verstopftes Waschbecken",
      "Langsamer Duschablauf",
      "Verstopfte Badewanne",
      "Küchenabfluss Problem",
      "Geruchsprobleme"
    ],

    priceFrom: 79,
    priceTypical: "80-150",
    pricingNote: "Festpreis nach Diagnose vor Ort",

    includes: [
      "Kostenlose Ersteinschätzung vor Ort",
      "Mechanische oder Hochdruck-Reinigung",
      "Funktionsprüfung",
      "Sauberes Arbeiten",
      "Kurze Tipps zur Vorbeugung"
    ],
    notIncluded: [
      "Kamera-Inspektion (+50€)",
      "Schriftliche Dokumentation (+20€)",
      "Weiterführende Diagnostik nach Vereinbarung"
    ],

    outcome: "Der bearbeitete Ablauf wird zum Abschluss geprüft.",

    duration: "20-45 Min",

    popular: false,
    cta: {
      text: "Termin vereinbaren",
      urgency: "Termin nach Vereinbarung"
    },

    linkedServices: ["abflussreinigung", "waschbecken-verstopft", "dusche-verstopft", "badewanne-verstopft"]
  },

  // 4. Komplett-Lösung - الأكثر شعبية
  {
    id: "komplett",
    slug: "komplett-loesung",
    name: "Komplett-Lösung",
    subtitle: "Einmal richtig machen",
    icon: "Shield",
    color: "emerald",

    intent: "komplett",
    whenToUse: "Sie wollen nicht nur das Problem lösen, sondern VERSTEHEN und VORBEUGEN.",
    idealFor: [
      "Tiefe oder hartnäckige Verstopfungen",
      "Unbekannte Ursache",
      "Sie wollen Ruhe haben",
      "Hausverkauf/-kauf",
      "Dokumentation erwünscht"
    ],

    priceFrom: 249,
    priceTypical: "320-450",
    pricingNote: "Leistungsumfang vor Arbeitsbeginn",

    includes: [
      "Alles aus Standard-Reinigung",
      "HD-Kamera-Inspektion",
      "Sie sehen das Problem SELBST",
      "Ursachenanalyse: WARUM ist es passiert?",
      "Schriftlicher Bericht mit Fotos",
      "Präventions-Empfehlung: Wie verhindern?",
      "Rückfragen zum dokumentierten Befund"
    ],
    notIncluded: [
      "Sanierung oder Reparatur nach gesondertem Angebot"
    ],

    outcome: "Sie erhalten einen Bericht zum untersuchten Abschnitt.",

    duration: "60-120 Min",

    popular: true,
    badge: "Mit Befundbericht",
    cta: {
      text: "Komplett-Lösung buchen",
      urgency: "Umfang und Preis vorab klären"
    },

    linkedServices: ["rohrreinigung", "kanalreinigung", "toilette-verstopft", "grundleitung-verstopft"]
  },

  // 5. Reinigung bei wiederkehrenden Störungen - للمشاكل المتكررة
  {
    id: "wiederkehrend",
    slug: "wiederkehrend-schutz",
    name: "Wiederkehrend-Schutz",
    subtitle: "Ursachen eingrenzen",
    icon: "RefreshCw",
    color: "purple",

    intent: "wiederkehrend",
    whenToUse: "Sie hatten das Problem schon MEHRMALS. Es nervt. Sie wollen eine DAUERHAFTE Lösung.",
    idealFor: [
      "Problem kommt immer wieder",
      "Alte Rohre/Altbau",
      "Wurzelprobleme",
      "Strukturelle Schäden vermutet",
      "Frustration mit vorherigen Firmen"
    ],

    priceFrom: 349,
    priceTypical: "400-600",
    pricingNote: "Reinigung und Prüfung nach Befund",

    includes: [
      "Kamerabefahrung des zugänglichen Abschnitts",
      "Befund und mögliche Ursachen besprechen",
      "Geeignete Reinigung vereinbaren",
      "Weiteren Prüfbedarf dokumentieren"
    ],
    notIncluded: [
      "Komplettsanierung (separates Angebot)"
    ],

    outcome: "Weitere Maßnahmen richten sich nach dem dokumentierten Befund.",

    duration: "90-180 Min",

    popular: false,
    badge: "Bei wiederkehrenden Störungen",
    cta: {
      text: "Prüfung anfragen",
      urgency: "Befund und nächste Schritte klären"
    },

    linkedServices: ["wurzelentfernung", "kanalreinigung", "rohrsanierung", "grundleitung-verstopft"]
  },

  // 6. Hausverwaltung-Paket
  {
    id: "hausverwaltung",
    slug: "hausverwaltung-paket",
    name: "Hausverwaltung-Paket",
    subtitle: "Für Verwalter & WEG",
    icon: "Building2",
    color: "slate",

    intent: "hausverwaltung",
    whenToUse: "Sie verwalten Immobilien und brauchen einen zuverlässigen Partner mit Dokumentation.",
    idealFor: [
      "Hausverwaltungen",
      "WEG-Verwaltungen",
      "Eigentümergemeinschaften",
      "Immobilienverwalter",
      "Facility Management"
    ],

    priceFrom: 0, // Rahmenvertrag
    priceTypical: "Nach Angebot",
    pricingNote: "Rahmenvertrag mit Festkonditionen",

    includes: [
      "Objekte und Kontaktpersonen festlegen",
      "Einsatzzeiten und Freigabewege vereinbaren",
      "Dokumentation für die Verwaltung abstimmen",
      "Abrechnung pro Objekt vereinbaren"
    ],
    notIncluded: [
      "Wartungsverträge (separat ab 29€/Einheit)"
    ],

    outcome: "Die Konditionen stehen im Rahmenangebot.",

    duration: "Je nach Einsatz",
    responseTime: "Nach Vereinbarung",

    popular: false,
    badge: "B2B",
    cta: {
      text: "Rahmenvertrag anfragen",
      urgency: "Objektliste und Anforderungen angeben"
    },

    linkedServices: ["wohnanlage-rohrreinigung", "kanalreinigung-gewerbe", "wartungsvertrag"]
  },

  // 7. Gewerbe-Paket
  {
    id: "gewerbe",
    slug: "gewerbe-paket",
    name: "Gewerbe-Paket",
    subtitle: "Für Restaurants, Hotels & Co",
    icon: "Store",
    color: "cyan",

    intent: "gewerbe",
    whenToUse: "Ihr Geschäftsbetrieb braucht schnelle, diskrete Hilfe – am besten außerhalb der Öffnungszeiten.",
    idealFor: [
      "Restaurants & Gastronomie",
      "Hotels",
      "Supermärkte",
      "Krankenhäuser",
      "Schulen & Kitas"
    ],

    priceFrom: 0, // Nach Anfrage
    priceTypical: "Nach Anfrage",
    pricingNote: "Individuelle Festkonditionen",

    includes: [
      "Terminfenster mit dem Betrieb vereinbaren",
      "Zugang und betriebliche Vorgaben klären",
      "Geeignete Reinigungsmethode abstimmen",
      "Erforderliche Nachweise im Angebot festhalten"
    ],
    notIncluded: [
      "Standardpreise (individuelles Angebot)"
    ],

    outcome: "Terminfenster und Leistungsumfang werden vereinbart.",

    duration: "Je nach Anforderung",

    popular: false,
    badge: "B2B",
    cta: {
      text: "Angebot anfragen",
      urgency: "Bedarf und Zeitfenster schildern"
    },

    linkedServices: ["gastronomie-reinigung", "hotel-rohrreinigung", "fettabscheider-reinigung", "industriereinigung"]
  },

  // 8. Wartungs-Vertrag
  {
    id: "wartung",
    slug: "wartungs-vertrag",
    name: "Wartungs-Vertrag",
    subtitle: "Probleme verhindern",
    icon: "Calendar",
    color: "orange",

    intent: "wartung",
    whenToUse: "Sie wollen KEINE Überraschungen. Sie möchten die Wartung planbar machen.",
    idealFor: [
      "Mehrfamilienhäuser",
      "Gewerbeimmobilien",
      "Alte Gebäude/Altbau",
      "Nach wiederkehrenden Problemen",
      "Hausverwaltungen (Kostensicherheit)"
    ],

    priceFrom: 29,
    priceTypical: "29-49",
    pricingNote: "pro Einheit/Monat",

    includes: [
      "Zu betreuende Einheiten festlegen",
      "Wartungsintervalle vereinbaren",
      "Prüfpunkte und Bericht festlegen",
      "Zusatzarbeiten gesondert beauftragen"
    ],
    notIncluded: [
      "Größere Sanierungen gemäß gesondertem Angebot"
    ],

    outcome: "Umfang, Intervalle und Vertragsdauer stehen im Angebot.",

    duration: "Quartalsweise Termine",

    popular: false,
    badge: "Für mehrere Einheiten",
    cta: {
      text: "Wartungsvertrag anfragen",
      urgency: "Einheiten und Intervalle klären"
    },

    linkedServices: ["rohrreinigung-wartung", "kanalwartung", "hebeanlage-wartung", "fettabscheider-wartung"]
  }
];

// Helper functions
export function getPackageById(id: string): Package | undefined {
  return packages.find(pkg => pkg.id === id);
}

export function getPackageBySlug(slug: string): Package | undefined {
  return packages.find(pkg => pkg.slug === slug);
}

export function getPackagesByIntent(intent: Package["intent"]): Package[] {
  return packages.filter(pkg => pkg.intent === intent);
}

export function getPackagesForService(serviceSlug: string): Package[] {
  return packages.filter(pkg => pkg.linkedServices.includes(serviceSlug));
}

export function getPopularPackages(): Package[] {
  return packages.filter(pkg => pkg.popular);
}

export function getB2BPackages(): Package[] {
  return packages.filter(pkg => pkg.intent === "hausverwaltung" || pkg.intent === "gewerbe" || pkg.intent === "wartung");
}

export function getPrivatePackages(): Package[] {
  return packages.filter(pkg => !["hausverwaltung", "gewerbe", "wartung"].includes(pkg.intent));
}

// Package recommendation based on situation
export interface Situation {
  isUrgent: boolean;
  hasHappenedBefore: boolean;
  wantsDocumentation: boolean;
  isCommercial: boolean;
  wantsUnderstanding: boolean;
}

export function recommendPackage(situation: Situation): Package {
  if (situation.isCommercial) {
    return getPackageById("gewerbe")!;
  }
  if (situation.isUrgent) {
    return getPackageById("notfall")!;
  }
  if (situation.hasHappenedBefore) {
    return getPackageById("wiederkehrend")!;
  }
  if (situation.wantsDocumentation || situation.wantsUnderstanding) {
    return getPackageById("komplett")!;
  }
  return getPackageById("standard")!;
}
