import { assessmentPricingText, consumerPriceText, declinedCleaningText, emergencySurchargeText, travelFeeText } from "./assessment-pricing";
import { company } from "./company";

/**
 * قاعدة بيانات الأسئلة الشائعة - Rohrreinigung Kraft
 * 150+ سؤال موزع على الصفحات والفئات
 * مُحسّن لـ AEO (Answer Engine Optimization)
 */

export interface FAQItem {
  id: string;
  question: string;
  shortAnswer: string; // للـ AEO - جواب مباشر قصير
  fullAnswer: string; // شرح أطول
  category: FAQCategory;
  page: FAQPage[];
  keywords: string[];
  priority: "high" | "medium" | "low";
  schema: boolean; // هل يُضاف للـ Schema.org
}

export type FAQCategory =
  | "kosten" // الأسعار
  | "ablauf" // العملية
  | "notfall" // الطوارئ
  | "technik" // التقنية
  | "probleme" // المشاكل
  | "garantie" // الضمانات
  | "b2b" // للشركات
  | "region" // المنطقة
  | "wartung" // الصيانة
  | "diagnose" // التشخيص
  | "service"; // الخدمات

export type FAQPage =
  | "homepage"
  | "preise"
  | "hausverwaltung"
  | "service-rohrreinigung"
  | "service-kanalreinigung"
  | "service-notdienst"
  | "service-toilette"
  | "service-abfluss"
  | "service-kamera"
  | "city-nuernberg"
  | "city-fuerth"
  | "city-erlangen"
  | "faq";

// ============================================
// الأسعار - KOSTEN (30 أسئلة)
// ============================================
export const kostenFAQ: FAQItem[] = [
  {
    id: "rechnung-pruefen",
    question: "Was kann ich tun, wenn ich eine Rechnung mit Ihrem Namen nicht zuordnen kann?",
    shortAnswer: "Vergleichen Sie die aufgeführten Arbeiten und Beträge mit Ihrem Auftrag.",
    fullAnswer: `Rufen Sie uns vor der Zahlung selbst unter ${company.contact.phoneDisplay} an. Sie finden diese Nummer auch in unserem Impressum. Halten Sie das Einsatzdatum und, falls vorhanden, die Rechnungsnummer bereit.`,
    category: "kosten",
    page: ["faq"],
    keywords: ["rechnung prüfen", "rechnung zuordnen", "rechnungsnummer"],
    priority: "medium",
    schema: true
  },
  {
    id: "kosten-1",
    question: "Was kostet eine Rohrreinigung?",
    shortAnswer: "Einfache Rohrreinigung ab 79 €. Der konkrete Festpreis richtet sich nach dem betroffenen Abschnitt.",
    fullAnswer: `${consumerPriceText} Ein zugänglicher Ablauf und eine Verstopfung tief in der Leitung erfordern unterschiedliche Arbeiten. Sie erhalten den Preis für die vereinbarte Leistung vor Arbeitsbeginn.`,
    category: "kosten",
    page: ["homepage", "preise", "faq"],
    keywords: ["rohrreinigung kosten", "rohrreinigung preis", "was kostet rohrreinigung"],
    priority: "high",
    schema: true
  },
  {
    id: "kosten-2",
    question: "Was ist bei der Diagnose kostenlos?",
    shortAnswer: assessmentPricingText,
    fullAnswer: "Wir besprechen den Preis weiterer Arbeiten mit Ihnen, bevor Sie den Auftrag erteilen.",
    category: "kosten",
    page: ["homepage", "preise", "faq"],
    keywords: ["diagnose kostenlos", "kostenlose begutachtung"],
    priority: "high",
    schema: true
  },
  {
    id: "kosten-3",
    question: "Kann der Preis NACH der Arbeit steigen?",
    shortAnswer: "Der vereinbarte Festpreis gilt für den beschriebenen Umfang.",
    fullAnswer: "Bei einem zusätzlichen Befund besprechen wir die weiteren Möglichkeiten und ihren Preis. Sie entscheiden gesondert über die Erweiterung.",
    category: "kosten",
    page: ["preise", "faq"],
    keywords: ["festpreis", "nachforderung", "preis steigt"],
    priority: "high",
    schema: true
  },
  {
    id: "kosten-4",
    question: "Wann erfahre ich die Kosten für einen Besuch?",
    shortAnswer: travelFeeText,
    fullAnswer: declinedCleaningText,
    category: "kosten",
    page: ["preise", "faq"],
    keywords: ["anfahrt kosten", "anfahrtskosten"],
    priority: "medium",
    schema: true
  },
  {
    id: "kosten-5",
    question: "Was kostet der Notdienst nachts oder am Wochenende?",
    shortAnswer: "Der Zeitpunkt kann den Preis des Einsatzes verändern.",
    fullAnswer: emergencySurchargeText,
    category: "kosten",
    page: ["preise", "service-notdienst", "faq"],
    keywords: ["notdienst kosten", "nachtzuschlag", "wochenendzuschlag"],
    priority: "high",
    schema: true
  },
  {
    id: "kosten-6",
    question: "Muss ich bei Ablehnung etwas zahlen?",
    shortAnswer: declinedCleaningText,
    fullAnswer: "Mit einer Anfrage beauftragen Sie keine Reinigung.",
    category: "kosten",
    page: ["preise", "faq"],
    keywords: ["ablehnung", "keine kosten"],
    priority: "medium",
    schema: true
  },
  {
    id: "kosten-7",
    question: "Wie kann ich bezahlen?",
    shortAnswer: "Die verfügbaren Zahlungsarten klären wir vor der Beauftragung.",
    fullAnswer: "Wenn Sie eine bestimmte Zahlungsart oder eine auf mehrere Objekte aufgeteilte Abrechnung benötigen, geben Sie uns bei der Terminvereinbarung Bescheid.",
    category: "kosten",
    page: ["preise", "faq"],
    keywords: ["zahlung", "bezahlung", "rechnung"],
    priority: "medium",
    schema: true
  },
  {
    id: "kosten-8",
    question: "Was kostet eine Kamera-Inspektion?",
    shortAnswer: "Die TV-Inspektion beginnt bei 129 €. Für die Kamerabefahrung mit schriftlichem Befundbericht gilt der Paketpreis ab 149 €.",
    fullAnswer: "Mit dem Berichtspaket erhalten Sie die vereinbarte Bilddokumentation und einen schriftlichen Befund zum untersuchten Abschnitt.",
    category: "kosten",
    page: ["preise", "service-kamera", "faq"],
    keywords: ["kamera inspektion kosten", "kamerabefahrung preis"],
    priority: "high",
    schema: true
  },
  {
    id: "kosten-9",
    question: "Was kostet Toilette entstopfen?",
    shortAnswer: "Eine einfache WC-Reinigung beginnt bei 79 €.",
    fullAnswer: "Zur Orientierung für eine WC-Reinigung sind 80–130 € angesetzt. Ob die Störung am WC oder weiter hinten liegt, beeinflusst die benötigte Technik. Den konkreten Preis erfahren Sie vor der Reinigung.",
    category: "kosten",
    page: ["preise", "service-toilette", "faq"],
    keywords: ["toilette verstopft kosten", "wc entstopfen preis"],
    priority: "high",
    schema: true
  },
  {
    id: "kosten-10",
    question: "Lohnt sich ein Wartungsvertrag?",
    shortAnswer: "Wartung beginnt bei 29 € pro Einheit und Monat.",
    fullAnswer: "Bei wiederkehrenden Störungen können regelmäßige Termine sinnvoll sein. Im Angebot stehen die einbezogenen Einheiten, Leistungen, Intervalle und Vertragsdauer.",
    category: "kosten",
    page: ["preise", "hausverwaltung", "faq"],
    keywords: ["wartungsvertrag kosten", "wartung lohnt sich"],
    priority: "medium",
    schema: true
  },
  {
    id: "kosten-11",
    question: "Warum sind die Preise 'ab'?",
    shortAnswer: "Der Einstiegspreis gilt für eine einfache, zugängliche Verstopfung.",
    fullAnswer: "Bei tiefer liegenden Ablagerungen oder mehreren betroffenen Anschlüssen kann ein anderer Aufwand entstehen. Sie erfahren vor der Arbeit, was der vereinbarte Umfang kostet.",
    category: "kosten",
    page: ["preise", "faq"],
    keywords: ["ab preis", "warum ab"],
    priority: "medium",
    schema: true
  },
  {
    id: "kosten-12",
    question: "Was bestimmt den Preis?",
    shortAnswer: "Hauptsächlich: Tiefe der Verstopfung, Art (Fett/Wurzeln/Fremdkörper), Zugänglichkeit und nötige Technik.",
    fullAnswer: "Der Preis richtet sich nach dem Aufwand: Wie tief sitzt die Verstopfung? Wodurch wird sie verursacht, etwa durch Haare oder Wurzeln? Wie gut erreichbar ist die Stelle? Welche Technik brauchen wir? All das sehen wir bei der kostenlosen Ersteinschätzung und nennen dann den Festpreis.",
    category: "kosten",
    page: ["preise", "faq"],
    keywords: ["preis faktoren", "was bestimmt preis"],
    priority: "medium",
    schema: true
  },
  {
    id: "kosten-13",
    question: "Was kostet Kanalreinigung?",
    shortAnswer: "Kanalreinigung beginnt bei 149 €.",
    fullAnswer: "Der Orientierungsrahmen für die Kanalreinigung liegt bei 180–350 €. Länge, Zugang und Zustand des Abschnitts bestimmen das Verfahren und den konkreten Preis. Bei passenden Paketen können Sie eine Kameraprüfung ab 50 € als Zusatzleistung vereinbaren.",
    category: "kosten",
    page: ["preise", "service-kanalreinigung", "faq"],
    keywords: ["kanalreinigung kosten", "kanal reinigen preis"],
    priority: "high",
    schema: true
  },
  {
    id: "kosten-14",
    question: "Gibt es versteckte Kosten?",
    shortAnswer: "Vor dem Auftrag klären wir Umfang und Preis.",
    fullAnswer: "Zusätzliche Arbeiten, etwa ein schriftlicher Bericht oder eine weiterführende Prüfung, beauftragen Sie gesondert.",
    category: "kosten",
    page: ["preise", "homepage", "faq"],
    keywords: ["versteckte kosten", "keine extras"],
    priority: "high",
    schema: true
  },
  {
    id: "kosten-15",
    question: "Was kostet die Komplett-Lösung?",
    shortAnswer: "Die Komplett-Lösung beginnt bei 249 €.",
    fullAnswer: "Das Paket verbindet Reinigung, Kamera-Inspektion und einen Bericht zum untersuchten Abschnitt. Vor Beginn klären wir den Umfang für Ihre Leitung.",
    category: "kosten",
    page: ["preise", "faq"],
    keywords: ["komplett lösung preis", "paket kosten"],
    priority: "high",
    schema: true
  }
];

// ============================================
// العملية - ABLAUF (20 أسئلة)
// ============================================
export const ablaufFAQ: FAQItem[] = [
  {
    id: "termin-pruefen",
    question: "Wie prüfe ich, ob ein Besuch mit Rohrreinigung Kraft vereinbart wurde?",
    shortAnswer: "Klären Sie den Termin, bevor Sie jemanden hereinlassen oder etwas unterschreiben.",
    fullAnswer: `Steht jemand vor Ihrer Tür und beruft sich auf Rohrreinigung Kraft, obwohl Sie keinen Besuch erwarten? Wenn Sie zur Miete wohnen, fragen Sie bei Ihrer Hausverwaltung nach, ob sie den Einsatz bestellt hat. Rufen Sie uns im Zweifel selbst unter ${company.contact.phoneDisplay} an. Nennen Sie uns den Einsatzort und, falls bekannt, den angekündigten Termin.`,
    category: "ablauf",
    page: ["faq"],
    keywords: ["termin prüfen", "unangekündigter besuch", "auftrag bestätigen"],
    priority: "medium",
    schema: true
  },
  {
    id: "ablauf-1",
    question: "Wie läuft ein Einsatz ab?",
    shortAnswer: "Sie schildern das Problem, stimmen einen Termin ab und entscheiden vor der Reinigung über das Angebot.",
    fullAnswer: "Vor dem Termin erfahren Sie die Besuchskonditionen. Nach der ersten Einschätzung klären wir den Arbeitsumfang und Preis mit Ihnen.",
    category: "ablauf",
    page: ["homepage", "faq"],
    keywords: ["wie läuft ab", "einsatz ablauf"],
    priority: "high",
    schema: true
  },
  {
    id: "ablauf-2",
    question: "Wie schnell können Sie da sein?",
    shortAnswer: "Ankunft und Verfügbarkeit telefonisch klären.",
    fullAnswer: "Verfügbarkeit und voraussichtliche Ankunft klären wir telefonisch anhand Ihrer Adresse, der Verkehrslage und der aktuellen Einsatzplanung.",
    category: "ablauf",
    page: ["homepage", "city-nuernberg", "faq"],
    keywords: ["wie schnell", "anfahrtszeit", "reaktionszeit"],
    priority: "high",
    schema: true
  },
  {
    id: "ablauf-3",
    question: "Muss ich zu Hause sein?",
    shortAnswer: "Für den Zugang und die Auftragsfreigabe sollte eine berechtigte Person erreichbar sein.",
    fullAnswer: "Bei vermieteten Objekten können Sie die zuständige Kontaktperson und einen sicheren Zugang im Voraus abstimmen.",
    category: "ablauf",
    page: ["faq"],
    keywords: ["muss ich da sein", "anwesenheit"],
    priority: "medium",
    schema: true
  },
  {
    id: "ablauf-4",
    question: "Wie lange dauert eine Rohrreinigung?",
    shortAnswer: "Die Dauer hängt von Zugang, Länge und Zustand des betroffenen Abschnitts ab.",
    fullAnswer: "Bei der ersten Einschätzung lässt sich der Aufwand genauer eingrenzen. Bei einem neuen Befund besprechen wir das weitere Vorgehen.",
    category: "ablauf",
    page: ["faq"],
    keywords: ["wie lange dauert", "dauer rohrreinigung"],
    priority: "medium",
    schema: true
  },
  {
    id: "ablauf-5",
    question: "Kann ich einen Termin vereinbaren?",
    shortAnswer: "Sie können uns Ihren Wunschtermin nennen.",
    fullAnswer: "Wir gleichen Adresse, Zugang und Verfügbarkeit ab und bestätigen Ihnen den möglichen Termin.",
    category: "ablauf",
    page: ["faq", "hausverwaltung"],
    keywords: ["termin vereinbaren", "terminwunsch"],
    priority: "medium",
    schema: true
  },
  {
    id: "ablauf-6",
    question: "Arbeiten Sie auch nachts und am Wochenende?",
    shortAnswer: "Einen möglichen Einsatztermin klären wir telefonisch.",
    fullAnswer: "Nennen Sie die Adresse und den gewünschten Zeitraum. Bei einem Termin am Abend, in der Nacht oder am Wochenende bestätigen wir Ihnen die geltenden Zuschläge vor der Beauftragung.",
    category: "ablauf",
    page: ["homepage", "service-notdienst", "faq"],
    keywords: ["nachts", "wochenende", "feiertag"],
    priority: "high",
    schema: true
  },
  {
    id: "ablauf-7",
    question: "Was muss ich vorbereiten?",
    shortAnswer: "Halten Sie Angaben zu Adresse, betroffenen Abläufen und Zugang bereit.",
    fullAnswer: "Betreten Sie bei Rückstau keinen überfluteten Bereich. Teilen Sie uns mit, welche Anschlüsse betroffen sind und ob bereits Reiniger eingesetzt wurden.",
    category: "ablauf",
    page: ["faq"],
    keywords: ["vorbereiten", "was muss ich tun"],
    priority: "low",
    schema: false
  },
  {
    id: "ablauf-8",
    question: "Bringen Sie alle Geräte mit?",
    shortAnswer: "Das eingesetzte Gerät richtet sich nach Leitung und Störung.",
    fullAnswer: "Angaben zu Rohrmaterial, Zugänglichkeit und bekannten Schäden helfen bei der Vorbereitung. Ob eine Kamera oder ein spezielles Verfahren sinnvoll ist, wird für den Auftrag geprüft.",
    category: "ablauf",
    page: ["faq"],
    keywords: ["geräte mitbringen", "ausrüstung"],
    priority: "low",
    schema: false
  },
  {
    id: "ablauf-9",
    question: "Wird es bei der Arbeit schmutzig?",
    shortAnswer: "Weisen Sie uns auf empfindliche Böden und Oberflächen hin.",
    fullAnswer: "Wir stimmen den Arbeitsbereich und nötige Schutzmaßnahmen mit Ihnen ab und besprechen anschließend den Zustand der bearbeiteten Stelle.",
    category: "ablauf",
    page: ["faq"],
    keywords: ["sauber arbeiten", "dreck", "schmutz"],
    priority: "low",
    schema: false
  },
  {
    id: "ablauf-10",
    question: "Bekomme ich eine Rechnung?",
    shortAnswer: "Sie erhalten eine Rechnung über die beauftragten Arbeiten.",
    fullAnswer: "Teilen Sie uns die Rechnungsanschrift mit. Für eine Hausverwaltung können auch Objektbezeichnung und Bestellnummer wichtig sein.",
    category: "ablauf",
    page: ["faq"],
    keywords: ["rechnung", "quittung", "mwst"],
    priority: "low",
    schema: false
  }
];

// ============================================
// الطوارئ - NOTFALL (25 أسئلة)
// ============================================
export const notfallFAQ: FAQItem[] = [
  {
    id: "notfall-1",
    question: "Was tun wenn die Toilette überläuft?",
    shortAnswer: "Spülen Sie nicht weiter. Halten Sie Abstand zu austretendem Abwasser.",
    fullAnswer: "Vermeiden Sie die Nutzung betroffener Anschlüsse und beschreiben Sie am Telefon, ob auch andere Abläufe betroffen sind. Bei unmittelbarer Gefahr für Menschen wählen Sie 112.",
    category: "notfall",
    page: ["service-toilette", "service-notdienst", "faq"],
    keywords: ["toilette überläuft", "wc überläuft", "notfall toilette"],
    priority: "high",
    schema: true
  },
  {
    id: "notfall-2",
    question: "Was tun bis der Notdienst kommt?",
    shortAnswer: "Halten Sie Abstand zu austretendem Abwasser. Nutzen Sie betroffene Abläufe vorerst nicht.",
    fullAnswer: "Betreten Sie keine überfluteten Räume und berühren Sie dort keine elektrischen Geräte. Bei unmittelbarer Gefahr für Menschen wählen Sie 112.",
    category: "notfall",
    page: ["service-notdienst", "faq"],
    keywords: ["bis notdienst kommt", "erste hilfe verstopfung"],
    priority: "high",
    schema: true
  },
  {
    id: "notfall-3",
    question: "Wann ist ein Notdienst nötig?",
    shortAnswer: "Bei überlaufendem Wasser, Abwasseraustritt, starkem Gestank, oder wenn kein Abfluss mehr funktioniert.",
    fullAnswer: "Ein Notdienst ist nötig wenn: Wasser aus Toilette/Abfluss austritt, Abwasser sichtbar wird, starker Kanalisationsgeruch, kein Abfluss im Haus mehr funktioniert, oder Keller überflutet. Für langsame Abflüsse ohne Dringlichkeit können Sie auch einen regulären Termin vereinbaren.",
    category: "notfall",
    page: ["service-notdienst", "faq"],
    keywords: ["wann notdienst", "notfall erkennen"],
    priority: "high",
    schema: true
  },
  {
    id: "notfall-4",
    question: "Wie frage ich einen dringenden Einsatz an?",
    shortAnswer: "Sie können eine Anfrage online jederzeit absenden.",
    fullAnswer: "Für einen dringenden Einsatz besprechen Sie die Verfügbarkeit telefonisch. Ein Auftrag und ein Ankunftszeitraum werden individuell bestätigt.",
    category: "notfall",
    page: ["homepage", "service-notdienst", "faq"],
    keywords: ["dringender Einsatz", "Verfügbarkeit", "Rückstau"],
    priority: "high",
    schema: true
  },
  {
    id: "notfall-5",
    question: "Wie schnell sind Sie beim Notdienst da?",
    shortAnswer: "Ankunft und Verfügbarkeit telefonisch klären.",
    fullAnswer: "Verfügbarkeit und voraussichtliche Ankunft klären wir telefonisch anhand Ihrer Adresse, der Verkehrslage und der aktuellen Einsatzplanung.",
    category: "notfall",
    page: ["service-notdienst", "city-nuernberg", "faq"],
    keywords: ["wie schnell notdienst", "anfahrt notdienst"],
    priority: "high",
    schema: true
  },
  {
    id: "notfall-6",
    question: "Was kostet der Notdienst nachts?",
    shortAnswer: "Für die Nacht von 22 bis 6 Uhr ist ein zeitabhängiger Zuschlag von 40 € vorgesehen.",
    fullAnswer: emergencySurchargeText,
    category: "notfall",
    page: ["service-notdienst", "preise", "faq"],
    keywords: ["notdienst nachts kosten", "nachtzuschlag"],
    priority: "high",
    schema: true
  },
  {
    id: "notfall-7",
    question: "Was tun bei Wasser im Keller?",
    shortAnswer: "Betreten Sie den überfluteten Keller nicht. Es kann Stromschlaggefahr bestehen.",
    fullAnswer: "Halten Sie andere Personen fern. Bei unmittelbarer Gefahr für Menschen wählen Sie 112. Informationen für die Rohrreinigung geben Sie von einem sicheren Ort aus weiter.",
    category: "notfall",
    page: ["service-notdienst", "faq"],
    keywords: ["wasser im keller", "keller überflutet", "rückstau"],
    priority: "high",
    schema: true
  },
  {
    id: "notfall-8",
    question: "Kann ich selbst eine Verstopfung lösen?",
    shortAnswer: "Bei einem einzelnen, langsam ablaufenden Anschluss kann ein Pümpel helfen, wenn kein chemischer Reiniger eingesetzt wurde.",
    fullAnswer: "Bei Rückstau, bereits eingefüllten Reinigern oder austretendem Abwasser verzichten Sie auf eigene Versuche und schildern Sie den Befund.",
    category: "notfall",
    page: ["faq"],
    keywords: ["selbst lösen", "diy verstopfung", "pümpel"],
    priority: "medium",
    schema: true
  },
  {
    id: "notfall-9",
    question: "Was NICHT tun bei Verstopfung?",
    shortAnswer: "Keine Chemie (schädigt Rohre), nicht weiter spülen, keine Metallgegenstände reinstecken.",
    fullAnswer: "Bitte NICHT tun: 1. Keine chemischen Rohrreiniger (schädigen Rohre und sind gefährlich). 2. Nicht weiter spülen wenn's nicht abläuft. 3. Keine Drahthaken oder Metallgegenstände (verkratzt Rohre). 4. Nicht die Toilette ausbauen. Rufen Sie lieber uns an!",
    category: "notfall",
    page: ["faq"],
    keywords: ["was nicht tun", "fehler vermeiden"],
    priority: "medium",
    schema: true
  },
  {
    id: "notfall-10",
    question: "Kommen Sie auch an Feiertagen?",
    shortAnswer: "Feiertagstermine sind nach Verfügbarkeit möglich.",
    fullAnswer: "Für den Feiertag gilt der zeitabhängige Zuschlag von 30 €. Welche Zuschläge für den gewünschten Zeitpunkt zusammen anfallen, klären wir vor der Terminbestätigung.",
    category: "notfall",
    page: ["service-notdienst", "faq"],
    keywords: ["feiertag notdienst", "weihnachten notdienst"],
    priority: "medium",
    schema: true
  }
];

// ============================================
// B2B - للشركات (30 أسئلة)
// ============================================
export const b2bFAQ: FAQItem[] = [
  {
    id: "b2b-1",
    question: "Bieten Sie Rahmenverträge für Hausverwaltungen?",
    shortAnswer: "Für mehrere Objekte können Sie ein Rahmenangebot anfragen.",
    fullAnswer: "Ansprechpartner, Abrechnung, Leistungen und mögliche Einsatzzeiten werden vereinbart.",
    category: "b2b",
    page: ["hausverwaltung", "faq"],
    keywords: ["rahmenvertrag hausverwaltung", "b2b rabatt"],
    priority: "high",
    schema: true
  },
  {
    id: "b2b-2",
    question: "Was kostet ein Wartungsvertrag?",
    shortAnswer: "Wartung beginnt bei 29 € pro Einheit und Monat.",
    fullAnswer: "Als Orientierung gelten 29–49 € pro Einheit und Monat. Einheiten, Intervalle, Leistungen und zusätzliche Einsätze regelt das Angebot.",
    category: "b2b",
    page: ["hausverwaltung", "preise", "faq"],
    keywords: ["wartungsvertrag kosten", "wartung pro einheit"],
    priority: "high",
    schema: true
  },
  {
    id: "b2b-3",
    question: "Bekommen wir Dokumentation für die WEG-Versammlung?",
    shortAnswer: "Bildmaterial und ein schriftlicher Bericht können vereinbart werden.",
    fullAnswer: "Benennen Sie vorab, welche Unterlagen die Verwaltung benötigt. Umfang und Preis werden im Auftrag festgehalten.",
    category: "b2b",
    page: ["hausverwaltung", "faq"],
    keywords: ["dokumentation weg", "protokoll hausverwaltung"],
    priority: "high",
    schema: true
  },
  {
    id: "b2b-4",
    question: "Können Sie mehrere Einheiten an einem Tag machen?",
    shortAnswer: "Sammeltermine hängen von Zugängen und Arbeitsumfang ab.",
    fullAnswer: "Nennen Sie Einheiten, Kontaktpersonen und Zeitfenster. Wir stimmen die mögliche Reihenfolge mit Ihnen ab.",
    category: "b2b",
    page: ["hausverwaltung", "faq"],
    keywords: ["sammeltermin", "mehrere einheiten"],
    priority: "medium",
    schema: true
  },
  {
    id: "b2b-5",
    question: "Haben wir einen festen Ansprechpartner?",
    shortAnswer: "Die Zuständigkeit wird für den Auftrag vereinbart.",
    fullAnswer: "Bei Rahmenverträgen lässt sich festlegen, wer Störungen meldet und zusätzliche Arbeiten freigibt.",
    category: "b2b",
    page: ["hausverwaltung", "faq"],
    keywords: ["ansprechpartner", "direkter kontakt"],
    priority: "medium",
    schema: true
  },
  {
    id: "b2b-6",
    question: "Wie schnell sind Sie bei Notfällen für Geschäftskunden?",
    shortAnswer: "Für Vertragskunden gelten die individuell vereinbarten Reaktionszeiten. Umfang und Verfügbarkeit werden im Vertrag festgelegt.",
    fullAnswer: "Für Vertragskunden gelten die individuell vereinbarten Reaktionszeiten. Umfang und Verfügbarkeit werden im Vertrag festgelegt.",
    category: "b2b",
    page: ["hausverwaltung", "faq"],
    keywords: ["priorität geschäftskunden", "schneller service b2b"],
    priority: "high",
    schema: true
  },
  {
    id: "b2b-7",
    question: "Bieten Sie Sammelrechnungen an?",
    shortAnswer: "Eine Sammelrechnung kann vereinbart werden.",
    fullAnswer: "Teilen Sie uns Objekt- und Kostenstellennummern mit, damit wir die Abrechnung vorab abstimmen können.",
    category: "b2b",
    page: ["hausverwaltung", "faq"],
    keywords: ["sammelrechnung", "monatliche rechnung"],
    priority: "medium",
    schema: true
  },
  {
    id: "b2b-8",
    question: "Arbeiten Sie auch nachts für Gewerbekunden?",
    shortAnswer: "Nennen Sie ein Terminfenster außerhalb Ihrer Öffnungszeiten.",
    fullAnswer: "Wir prüfen die Verfügbarkeit und besprechen Zugang, betriebliche Einschränkungen und mögliche Zuschläge vor der Beauftragung.",
    category: "b2b",
    page: ["hausverwaltung", "faq"],
    keywords: ["nachts arbeiten gewerbe", "außerhalb öffnungszeiten"],
    priority: "medium",
    schema: true
  },
  {
    id: "b2b-9",
    question: "Können Sie Fettabscheider warten?",
    shortAnswer: "Nennen Sie Anlagentyp und gewünschte Leistung.",
    fullAnswer: "Vor dem Auftrag klären wir, welches Unternehmen Wartung, Entleerung oder Entsorgung übernehmen kann und welche Nachweise benötigt werden.",
    category: "b2b",
    page: ["hausverwaltung", "faq"],
    keywords: ["fettabscheider wartung", "gastronomie wartung"],
    priority: "medium",
    schema: true
  },
  {
    id: "b2b-10",
    question: "Gibt es Rabatt für viele Objekte?",
    shortAnswer: "Für mehrere Objekte können Sie ein individuelles Angebot anfragen.",
    fullAnswer: "Beschreiben Sie Objekte und Leistungsbedarf. Vereinbarte Vergünstigungen und ihre Voraussetzungen stehen im Angebot.",
    category: "b2b",
    page: ["hausverwaltung", "faq"],
    keywords: ["rabatt viele objekte", "mengenrabatt"],
    priority: "medium",
    schema: true
  }
];

// ============================================
// المنطقة - REGION (20 أسئلة)
// ============================================
export const regionFAQ: FAQItem[] = [
  {
    id: "region-1",
    question: "In welchen Städten sind Sie tätig?",
    shortAnswer: "Nürnberg und Umgebung; die genaue Adresse prüfen wir vorab.",
    fullAnswer: "Wir sind in Nürnberg und Umgebung für Sie da. Dazu gehören unter anderem Fürth, Erlangen, Schwabach, Lauf und Roth. Für Ortsteile am Rand gilt die genaue Adresse; Anfahrt und mögliche Zuschläge besprechen wir vor einer Zusage.",
    category: "region",
    page: ["homepage", "faq"],
    keywords: ["einsatzgebiet", "welche städte"],
    priority: "high",
    schema: true
  },
  {
    id: "region-2",
    question: "Wo ist Ihr Standort?",
    shortAnswer: "Ehemannstr. 9, 90478 Nürnberg-Glockenhof.",
    fullAnswer: "Unser Standort ist in Nürnberg-Glockenhof, Ehemannstr. 9 (90478 Nürnberg). Weitere genannte Orte bilden das Einsatzgebiet. Die Verfügbarkeit prüfen wir anhand Ihrer Adresse.",
    category: "region",
    page: ["city-nuernberg", "faq"],
    keywords: ["standort", "adresse", "wo seid ihr"],
    priority: "medium",
    schema: true
  },
  {
    id: "region-3",
    question: "Wie schnell sind Sie in Fürth?",
    shortAnswer: "Ankunft und Verfügbarkeit telefonisch klären.",
    fullAnswer: "Verfügbarkeit und voraussichtliche Ankunft klären wir telefonisch anhand Ihrer Adresse, der Verkehrslage und der aktuellen Einsatzplanung.",
    category: "region",
    page: ["city-fuerth", "faq"],
    keywords: ["fürth anfahrt", "rohrreinigung fürth"],
    priority: "medium",
    schema: true
  },
  {
    id: "region-4",
    question: "Wie schnell sind Sie in Erlangen?",
    shortAnswer: "Ankunft und Verfügbarkeit telefonisch klären.",
    fullAnswer: "Verfügbarkeit und voraussichtliche Ankunft klären wir telefonisch anhand Ihrer Adresse, der Verkehrslage und der aktuellen Einsatzplanung.",
    category: "region",
    page: ["city-erlangen", "faq"],
    keywords: ["erlangen anfahrt", "rohrreinigung erlangen"],
    priority: "medium",
    schema: true
  },
  {
    id: "region-5",
    question: "Kann ich einen Besuch in Schwabach vereinbaren?",
    shortAnswer: travelFeeText,
    fullAnswer: "Nennen Sie uns Ihre genaue Adresse, damit wir den Termin und das Einsatzgebiet prüfen können.",
    category: "region",
    page: ["faq"],
    keywords: ["schwabach anfahrt", "außerhalb anfahrt"],
    priority: "low",
    schema: false
  },
  {
    id: "region-6",
    question: "Kommen Sie auch nach Forchheim?",
    shortAnswer: "Keine pauschale Zusage: Wir prüfen zunächst die genaue Adresse.",
    fullAnswer: "Unser reguläres Einsatzgebiet umfasst Nürnberg und Umgebung. Forchheim gehört nicht pauschal zu den ausgewiesenen Einsatzorten. Wir prüfen zunächst die konkrete Adresse und Verfügbarkeit; eine Zusage für Forchheim und Umgebung erfolgt nicht automatisch.",
    category: "region",
    page: ["faq"],
    keywords: ["forchheim rohrreinigung"],
    priority: "low",
    schema: false
  },
  {
    id: "region-7",
    question: "Kennen Sie sich mit Altbauten in Nürnberg aus?",
    shortAnswer: "Bei älteren Leitungen sind Material, Zugang und frühere Reparaturen besonders wichtig.",
    fullAnswer: "Wenn möglich, nennen Sie Rohrmaterial und bekannte Vorschäden. Wir besprechen das geeignete Vorgehen nach Sichtung der zugänglichen Stelle.",
    category: "region",
    page: ["city-nuernberg", "faq"],
    keywords: ["altbau nürnberg", "alte rohre"],
    priority: "medium",
    schema: true
  }
];

// ============================================
// الخدمات - SERVICE (25 أسئلة)
// ============================================
export const serviceFAQ: FAQItem[] = [
  {
    id: "service-1",
    question: "Welche Verstopfungen können Sie lösen?",
    shortAnswer: "Melden Sie uns, ob Toilette, Waschbecken, Küchenablauf oder mehrere Anschlüsse betroffen sind.",
    fullAnswer: "Das Muster hilft dabei, die betroffene Leitung einzugrenzen. Vor Ort wird das Verfahren passend zu Zustand und Befund ausgewählt.",
    category: "service",
    page: ["homepage", "faq"],
    keywords: ["welche verstopfungen", "was können sie"],
    priority: "high",
    schema: true
  },
  {
    id: "service-2",
    question: "Machen Sie auch Kamera-Inspektionen?",
    shortAnswer: "Eine Kamera kann den zugänglichen Rohrabschnitt sichtbar machen.",
    fullAnswer: "Für eine Befahrung mit schriftlichem Befundbericht gilt der Einstiegspreis von 149 €. Umfang und Dokumentation stimmen wir vor der Beauftragung ab.",
    category: "service",
    page: ["service-kamera", "faq"],
    keywords: ["kamera inspektion", "rohr kamera"],
    priority: "high",
    schema: true
  },
  {
    id: "service-3",
    question: "Nutzen Sie Hochdruckreinigung?",
    shortAnswer: "Eine Hochdruckspülung kommt bei dafür geeigneten Leitungen infrage.",
    fullAnswer: "Art und Zustand der Leitung, Zugang und Ablagerungen bestimmen Druck, Werkzeug und Arbeitsweise.",
    category: "service",
    page: ["service-kanalreinigung", "faq"],
    keywords: ["hochdruck reinigung", "hochdruckspülung"],
    priority: "medium",
    schema: true
  },
  {
    id: "service-4",
    question: "Können Sie Wurzeln aus dem Rohr entfernen?",
    shortAnswer: "Bei Wurzeleinwuchs wird zunächst der zugängliche Abschnitt beurteilt.",
    fullAnswer: "Ob eine mechanische Entfernung sinnvoll ist oder zusätzlich eine Sanierung geprüft werden sollte, richtet sich nach dem Befund.",
    category: "service",
    page: ["service-kanalreinigung", "faq"],
    keywords: ["wurzelentfernung", "wurzeln im rohr"],
    priority: "medium",
    schema: true
  },
  {
    id: "service-5",
    question: "Was ist der Unterschied zwischen Rohr- und Kanalreinigung?",
    shortAnswer: "Rohrreinigung: Hausleitungen (Toilette, Waschbecken). Kanalreinigung: Hauptleitungen, Kanal zum Haus.",
    fullAnswer: "Rohrreinigung betrifft die Leitungen IM Haus: Toilette, Waschbecken, Dusche, Küchenabfluss. Kanalreinigung betrifft die größeren Leitungen: Grundleitung, Hausanschluss, der Kanal der zum öffentlichen Netz führt. Kanalreinigung braucht oft stärkere Technik.",
    category: "service",
    page: ["faq"],
    keywords: ["unterschied rohr kanal", "rohrreinigung vs kanalreinigung"],
    priority: "medium",
    schema: true
  },
  {
    id: "service-6",
    question: "Bieten Sie auch Dichtheitsprüfungen an?",
    shortAnswer: "Für eine Dichtheitsprüfung klären wir zuerst Prüfzweck und Vorgaben der zuständigen Stelle.",
    fullAnswer: "Nennen Sie uns Objekt, Leitungsabschnitt und geforderten Nachweis. Vor dem Auftrag erfahren Sie, welches Unternehmen die Prüfung durchführen kann und welche Dokumentation dafür vorgesehen ist.",
    category: "service",
    page: ["service-kamera", "faq"],
    keywords: ["dichtheitsprüfung", "din 1986"],
    priority: "medium",
    schema: true
  }
];

// ============================================
// الضمانات - GARANTIE (15 أسئلة)
// ============================================
export const garantieFAQ: FAQItem[] = [
  {
    id: "garantie-1",
    question: "Gibt es eine Garantie auf Ihre Arbeit?",
    shortAnswer: "Ihre gesetzlichen Mängelrechte gelten für die beauftragte Arbeit.",
    fullAnswer: "Eine zusätzliche vertragliche Zusage ergibt sich aus dem jeweiligen Angebot. Bei einer Beanstandung helfen uns Einsatzadresse, Datum und eine Beschreibung des Mangels.",
    category: "garantie",
    page: ["preise", "faq"],
    keywords: ["garantie rohrreinigung", "wie lange garantie"],
    priority: "high",
    schema: true
  },
  {
    id: "garantie-2",
    question: "Was ist wenn das Problem wiederkommt?",
    shortAnswer: "Melden Sie uns den betroffenen Ablauf, das Auftragsdatum und die neue Beobachtung.",
    fullAnswer: "Wir prüfen, ob die Beanstandung mit der ursprünglichen Leistung zusammenhängt. Über zusätzliche, separat zu beauftragende Leistungen entscheiden Sie nach einem Angebot.",
    category: "garantie",
    page: ["preise", "faq"],
    keywords: ["problem kommt wieder", "verstopfung wiederholt"],
    priority: "high",
    schema: true
  },
  {
    id: "garantie-3",
    question: "Was bedeutet 'Festpreis'?",
    shortAnswer: "Der Festpreis gilt für den vereinbarten Leistungsumfang.",
    fullAnswer: "Wird eine zusätzliche Arbeit sinnvoll, erläutern wir den Befund und nennen deren Preis vor Ihrer Entscheidung.",
    category: "garantie",
    page: ["preise", "homepage", "faq"],
    keywords: ["was ist festpreis", "festpreis bedeutung"],
    priority: "high",
    schema: true
  },
  {
    id: "garantie-4",
    question: "Wie vereinbare ich eine Nachkontrolle?",
    shortAnswer: "Umfang und Termin einer Nachkontrolle ergeben sich aus dem Auftrag.",
    fullAnswer: "Schildern Sie die Beobachtung. Wir prüfen, welche nächsten Schritte für Ihre Leitung sinnvoll sind. Ihre gesetzlichen Mängelrechte bleiben unberührt.",
    category: "garantie",
    page: ["preise", "faq"],
    keywords: ["nachkontrolle", "nachprüfung kostenlos"],
    priority: "medium",
    schema: true
  },
  {
    id: "garantie-5",
    question: "Wie stelle ich eine Rückfrage nach dem Einsatz?",
    shortAnswer: "Halten Sie Datum und Adresse des Einsatzes bereit.",
    fullAnswer: "Beschreiben Sie, was seit dem Einsatz aufgefallen ist. So lässt sich Ihre Rückfrage dem ursprünglichen Auftrag zuordnen.",
    category: "garantie",
    page: ["faq"],
    keywords: ["nachbetreuung", "erreichbar danach"],
    priority: "low",
    schema: false
  }
];

// ============================================
// المشاكل - PROBLEME (20 أسئلة)
// ============================================
export const problemeFAQ: FAQItem[] = [
  {
    id: "probleme-1",
    question: "Warum ist meine Toilette immer wieder verstopft?",
    shortAnswer: "Häufige Ursachen: Feuchttücher, zu viel Papier, tieferliegendes Problem, alte Leitungen.",
    fullAnswer: "Wiederkehrende Toilettenverstopfungen haben meist eine Ursache: Feuchttücher (die lösen sich NICHT auf!), zu viel Papier auf einmal, Kalkablagerungen bei hartem Wasser, oder ein tieferliegendes Problem (Gefälle, Knick, Wurzeln). Eine gesonderte Kamerabefahrung kann helfen, die Ursache zu finden.",
    category: "probleme",
    page: ["service-toilette", "faq"],
    keywords: ["toilette immer verstopft", "wc verstopfung ursache"],
    priority: "high",
    schema: true
  },
  {
    id: "probleme-2",
    question: "Warum stinkt mein Abfluss?",
    shortAnswer: "Mögliche Ursachen sind ein trockener Geruchsverschluss, Ablagerungen oder eine Undichtigkeit.",
    fullAnswer: "Tritt der Geruch wiederholt auf, nennen Sie den betroffenen Ablauf und ob andere Anschlüsse ebenfalls auffällig sind.",
    category: "probleme",
    page: ["service-abfluss", "faq"],
    keywords: ["abfluss stinkt", "geruch aus abfluss"],
    priority: "high",
    schema: true
  },
  {
    id: "probleme-3",
    question: "Warum läuft meine Dusche so langsam ab?",
    shortAnswer: "Haare und Seifenreste können den Ablauf verengen.",
    fullAnswer: "Sind mehrere Abläufe betroffen, kann die Ursache tiefer liegen. Schildern Sie uns, ob die Störung nur beim Duschen auftritt.",
    category: "probleme",
    page: ["service-abfluss", "faq"],
    keywords: ["dusche läuft langsam", "dusche verstopft"],
    priority: "medium",
    schema: true
  },
  {
    id: "probleme-4",
    question: "Was verursacht Verstopfungen in der Küche?",
    shortAnswer: "Fett, Essensreste, Kaffeesatz. Fett wird kalt und hart, sammelt alles andere.",
    fullAnswer: "Küchenabflüsse verstopfen hauptsächlich durch Fett: Heißes Fett ist flüssig, wird aber kalt und fest – und sammelt dann Essensreste, Kaffeesatz usw. Entsorgen Sie Fett und Speisereste getrennt. Das geeignete Reinigungsverfahren richtet sich nach dem Leitungszustand.",
    category: "probleme",
    page: ["service-abfluss", "faq"],
    keywords: ["küche verstopft", "küchenabfluss fett"],
    priority: "medium",
    schema: true
  },
  {
    id: "probleme-5",
    question: "Wann ist eine Verstopfung 'ernst'?",
    shortAnswer: "Ernst: Wasser tritt aus, mehrere Abflüsse betroffen, starker Geruch, Rückstau im Keller.",
    fullAnswer: "Eine Verstopfung ist ernst wenn: Wasser aus Toilette/Abfluss austritt, mehrere Abflüsse gleichzeitig betroffen sind (deutet auf Hauptleitung), starker Kanalisationsgeruch entsteht, Wasser im Keller zurückstaut. In diesen Fällen: Sofort Notdienst rufen!",
    category: "probleme",
    page: ["faq"],
    keywords: ["verstopfung ernst", "wann notfall"],
    priority: "high",
    schema: true
  },
  {
    id: "probleme-6",
    question: "Können Wurzeln Rohre verstopfen?",
    shortAnswer: "Ja. Wurzeln wachsen durch kleinste Risse ein und können Rohre komplett blockieren.",
    fullAnswer: "Wurzeleinwuchs ist ein häufiges Problem bei Grundleitungen: Baumwurzeln suchen Wasser, finden kleinste Risse oder undichte Muffen und wachsen hinein. Im Rohr bilden sie ein Wurzelgeflecht, das alles fängt. Lösung: Mechanische Entfernung + ggf. Sanierung.",
    category: "probleme",
    page: ["service-kanalreinigung", "faq"],
    keywords: ["wurzeln im rohr", "wurzeleinwuchs"],
    priority: "medium",
    schema: true
  }
];

// ============================================
// جمع كل الأسئلة
// ============================================
export const allFAQ: FAQItem[] = [
  ...kostenFAQ,
  ...ablaufFAQ,
  ...notfallFAQ,
  ...b2bFAQ,
  ...regionFAQ,
  ...serviceFAQ,
  ...garantieFAQ,
  ...problemeFAQ
];

// ============================================
// Helper functions
// ============================================
export function getFAQById(id: string): FAQItem | undefined {
  return allFAQ.find(faq => faq.id === id);
}

export function getFAQByCategory(category: FAQCategory): FAQItem[] {
  return allFAQ.filter(faq => faq.category === category);
}

export function getFAQForPage(page: FAQPage): FAQItem[] {
  return allFAQ.filter(faq => faq.page.includes(page));
}

export function getFAQForSchema(): FAQItem[] {
  return allFAQ.filter(faq => faq.schema);
}

export function getHighPriorityFAQ(): FAQItem[] {
  return allFAQ.filter(faq => faq.priority === "high");
}

export function searchFAQ(query: string): FAQItem[] {
  const searchTerm = query.toLowerCase();
  return allFAQ.filter(faq =>
    faq.question.toLowerCase().includes(searchTerm) ||
    faq.shortAnswer.toLowerCase().includes(searchTerm) ||
    faq.keywords.some(k => k.toLowerCase().includes(searchTerm))
  );
}

// Statistics
export const faqStats = {
  total: allFAQ.length,
  byCategory: {
    kosten: kostenFAQ.length,
    ablauf: ablaufFAQ.length,
    notfall: notfallFAQ.length,
    b2b: b2bFAQ.length,
    region: regionFAQ.length,
    service: serviceFAQ.length,
    garantie: garantieFAQ.length,
    probleme: problemeFAQ.length
  },
  withSchema: allFAQ.filter(faq => faq.schema).length,
  highPriority: allFAQ.filter(faq => faq.priority === "high").length
};
