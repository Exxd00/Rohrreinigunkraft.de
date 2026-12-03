import { serviceArea } from "./service-area";

/**
 * Company data and content for Rohrreinigung Kraft
 * Focused on Mittelfranken: Nürnberg, Fürth, Erlangen + 30km Umkreis
 *
 * Ankunft und Verfügbarkeit werden telefonisch abgestimmt.
 */

export const company = {
  name: "Rohrreinigung Kraft",
  tagline: "Rohrreinigung in Nürnberg und Umgebung",
  subTagline: "Nürnberg • Fürth • Erlangen",
  mainCity: "Nürnberg",
  priorityCities: ["Nürnberg", "Fürth", "Erlangen"],
  region: "Mittelfranken",
  serviceRadius: serviceArea.radiusKm, // website coverage; Ads has its own setting

  contact: {
    phone: "+49 911 89218682",
    phoneDisplay: "0911 89218682",
    email: "Info@Rohrreinigung-kraft.de",
    whatsapp: "+4991189218682",
  },

  address: {
    street: "Ehemannstr. 9",
    zip: "90478",
    city: "Nürnberg",
    district: "Glockenhof",
    region: "Bayern",
    country: "Deutschland",
    fullAddress: "Ehemannstr. 9, 90478 Nürnberg-Glockenhof",
    googleMapsUrl: "https://maps.app.goo.gl/u8wZg2y4ERE86XtL6?g_st=ic",
  },

  legal: {
    ustIdNr: "DE362340841",
    inhaber: "Michael Kraft",
  },

  hours: {
    regular: "Notdienst anfragen",
    emergencyText: "Verfügbarkeit und Ankunft telefonisch klären",
  },

  pricing: {
    type: "quote",
    text: "Festpreis nach kostenloser Ersteinschätzung vor Ort",
    transparent: true,
    guarantees: [
      "Kostenlose Ersteinschätzung vor Ort",
      "Festpreis vor Arbeitsbeginn",
      "Keine versteckten Kosten",
      "Kein Start ohne Ihr OK",
    ],
    services: {
      rohrreinigung: { from: 79, label: "Rohrreinigung", description: "Verstopfte Rohrleitungen" },
      kanalreinigung: { from: 149, label: "Kanalreinigung", description: "Mit Hochdruck-Spültechnik" },
      toiletteVerstopft: { from: 79, label: "Toilette verstopft", description: "Reinigung bei verstopfter Toilette" },
      abflussreinigung: { from: 69, label: "Abflussreinigung", description: "Küche, Bad, Dusche" },
      notdienst: { from: 99, label: "Rohrreinigungsnotdienst", description: "Termin nach Verfügbarkeit" },
      kameraInspektion: { from: 129, label: "TV-Inspektion", description: "Mit HD-Kamera" },
      dichtheitspruefung: { from: 179, label: "Dichtheitsprüfung", description: "Prüfverfahren nach Vereinbarung" },
      rohrsanierung: { from: 299, label: "Rohrsanierung", description: "Verfahren nach Befund" },
      wartungsvertrag: { from: 29, label: "Wartungsvertrag", description: "Monatlich / pro Einheit" },
    },
  },

  // Google Reviews URL
  googleReviewsUrl: "https://maps.google.com/maps?cid=9644824578368654069",

  socialLinks: {
    facebook: "",
    instagram: "",
    google: "https://maps.google.com/maps?cid=9644824578368654069",
    gelbeSeiten: "https://www.gelbeseiten.de/gsbiz/57c4739e-9c15-49d8-9a90-eca1cb4fdc82",
  },

  seo: {
    defaultTitle: "Rohrreinigung Nürnberg | Reinigung & Notdienst – Kraft",
    defaultDescription: "Rohrreinigung in Nürnberg und Umgebung. Preis vor Arbeitsbeginn. Verfügbarkeit und Ankunft telefonisch klären: 0911 89218682.",
    keywords: [
      "Rohrreinigung Nürnberg",
      "Rohrreinigung Fürth",
      "Rohrreinigung Erlangen",
      "Kanalreinigung Mittelfranken",
      "Abfluss verstopft Nürnberg",
      "Notdienst Rohrreinigung",
      "Toilette verstopft",
      "Rohrreinigungsnotdienst",
    ],
    domain: "https://rohrreinigung-kraft.de"
  }
};

export const gallery = [
  {
    id: 1,
    title: "Kanalschacht mit Ablagerungen",
    description: "Stark verschmutzter Kanalschacht mit Fett und Ablagerungen",
    category: "Kanalreinigung",
    serviceSlug: "kanalreinigung",
    image: "/work/kanalreinigung-vorher.jpg",
  },
  {
    id: 2,
    title: "Freier Schachtboden",
    description: "Blick auf den freiliegenden Schachtboden",
    category: "Kanalreinigung",
    serviceSlug: "kanalreinigung",
    image: "/work/kanalreinigung-nachher.jpg",
  },
  {
    id: 3,
    title: "Wurzeleinwuchs im Rohr",
    description: "Eingewachsene Wurzeln – eine der häufigsten Verstopfungsursachen",
    category: "Rohrreinigung",
    serviceSlug: "rohrreinigung",
    image: "/work/verstopfung-wurzeln.jpg",
  },
  {
    id: 4,
    title: "Fettablagerungen im Abfluss",
    description: "Verhärtete Fettschichten verengen den Abfluss – typisch in Küche & Gastro",
    category: "Abflussreinigung",
    serviceSlug: "abflussreinigung",
    image: "/work/fettablagerungen.jpg",
  },
  {
    id: 5,
    title: "Ablagerungen im Rohr",
    description: "Feste Ablagerungen an der Rohrwand reduzieren den Durchfluss",
    category: "Kanalreinigung",
    serviceSlug: "kanalreinigung",
    image: "/work/ablagerung.jpg",
  },
  {
    id: 6,
    title: "Starke Verkrustungen",
    description: "Sichtbare Ablagerungen verengen den Rohrquerschnitt massiv",
    category: "Kanalreinigung",
    serviceSlug: "kanalreinigung",
    image: "/work/ablagerungen.jpg",
  },
  {
    id: 7,
    title: "Verschmutzung im Rohr",
    description: "Schlamm und Schmutz im Rohrinneren vor der Reinigung",
    category: "Rohrreinigung",
    serviceSlug: "rohrreinigung",
    image: "/work/verschmutzungen-rohr.jpg",
  },
  {
    id: 8,
    title: "TV-Kamerabefahrung",
    description: "Kamerabild aus einer Rohrleitung",
    category: "Kamera-Inspektion",
    serviceSlug: "kamera-inspektion",
    image: "/work/kamerabefahrung.jpg",
  },
  {
    id: 9,
    title: "Kamera-Inspektion der Leitung",
    description: "Dokumentierte Zustandsprüfung Ihrer Rohrleitung",
    category: "Kamera-Inspektion",
    serviceSlug: "kamera-inspektion",
    image: "/work/kamerabefahrung-2.jpg",
  },
  {
    id: 10,
    title: "Bodenablauf reinigen",
    description: "Gründliche Reinigung eines verstopften Bodenablaufs",
    category: "Abflussreinigung",
    serviceSlug: "abflussreinigung",
    image: "/work/bodenablauf-reinigen.jpg",
  },
];

// Schachtaufnahmen für den interaktiven Bildvergleich
export const beforeAfterGallery = [
  {
    id: 1,
    title: "Kanalschacht-Reinigung",
    description:
      "Die Aufnahmen zeigen einen verschmutzten Schacht und einen freien Schachtboden.",
    category: "Kanalreinigung",
    serviceSlug: "kanalreinigung",
    beforeImage: "/work/kanalreinigung-vorher.jpg",
    afterImage: "/work/kanalreinigung-nachher.jpg",
  },
];

// Videoaufzeichnungen für die Galerie
export const workVideos = [
  {
    id: "kamerabefahrung-stromkabel",
    title: "Kamera-Inspektion einer Abwasserleitung",
    shortTitle: "TV-Kamerabefahrung",
    description:
      "Die Kamera zeigt ein quer durch den Rohrquerschnitt verlaufendes Kabel. Solche Hindernisse lassen sich bei einer Befahrung im Bild festhalten.",
    category: "Kamera-Inspektion",
    serviceSlug: "kamera-inspektion",
    src: "/videos/kamerabefahrung-stromkabel.mp4",
    poster: "/videos/kamerabefahrung-stromkabel-poster.jpg",
    orientation: "landscape" as const,
    duration: "1:48",
    featured: true,
  },
  {
    id: "einsatz-kanal",
    title: "Kanalschacht vor dem Einsatz",
    shortTitle: "Kanalschacht",
    description:
      "Im Schacht sind Schlamm und Ablagerungen zu sehen. Für die Wahl des Reinigungsverfahrens sind auch Zugang und Leitungsverlauf wichtig.",
    category: "Kanalreinigung",
    serviceSlug: "kanalreinigung",
    src: "/videos/einsatz-kanal.mp4",
    poster: "/videos/einsatz-kanal-poster.jpg",
    orientation: "portrait" as const,
    duration: "0:10",
    featured: false,
  },
  {
    id: "einsatz-rohr",
    title: "Verkalkte Rohrleitung von innen",
    shortTitle: "Rohr von innen",
    description:
      "Die Aufnahme zeigt Ablagerungen an der Rohrwand. Sie verengen den freien Querschnitt der Leitung.",
    category: "Rohrreinigung",
    serviceSlug: "rohrreinigung",
    src: "/videos/einsatz-rohr.mp4",
    poster: "/videos/einsatz-rohr-poster.jpg",
    orientation: "portrait" as const,
    duration: "0:10",
    featured: false,
  },
];

// How it works steps
export const howItWorks = [
  {
    step: 1,
    title: "Anruf & Beratung",
    description: "Rufen Sie uns an oder schreiben Sie uns. Wir beraten Sie kostenlos und unverbindlich.",
    icon: "phone"
  },
  {
    step: 2,
    title: "Termin abstimmen",
    description: "Wir klären Verfügbarkeit und voraussichtliche Ankunft telefonisch mit Ihnen.",
    icon: "truck"
  },
  {
    step: 3,
    title: "Reinigung beauftragen",
    description: "Sie erhalten den Preis für die vereinbarte Arbeit und entscheiden über die Beauftragung.",
    icon: "check"
  }
];
