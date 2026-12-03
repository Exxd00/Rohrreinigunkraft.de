// جميع الخدمات والخدمات الفرعية - قائمة موسعة 100+ خدمة
export interface Service {
  name: string;
  slug: string;
  category: string;
  shortDescription: string;
  longDescription: string;
  features: string[];
  icon: string;
  priceRange?: string;
  keywords?: string[];
}

export const serviceCategories = [
  "Rohrreinigung",
  "Kanalreinigung",
  "Abflussreinigung",
  "Notdienst",
  "Inspektion",
  "Sanierung",
  "Wartung",
  "Spezialreinigung",
];

// Generator function for services
const createService = (
  name: string,
  slug: string,
  category: string,
  shortDescription: string,
  features: string[],
  icon: string,
  longDescription?: string
): Service => ({
  name,
  slug,
  category,
  shortDescription,
  longDescription: longDescription || `${shortDescription} Für einen Termin klären wir Zugang, Verfahren und Preis mit Ihnen.`,
  features,
  icon,
});

export const services: Service[] = [
  // === ROHRREINIGUNG HAUPTKATEGORIE ===
  createService(
    "Rohrreinigung",
    "rohrreinigung",
    "Rohrreinigung",
    "Professionelle Beseitigung von Rohrverstopfungen",
    ["Ursache der Blockade eingrenzen", "Moderne Hochdruckreinigung", "Verfahren auf Material und Zustand abstimmen", "Notdienst nach Verfügbarkeit", "Preis vor Arbeitsbeginn"],
    "pipe"
  ),
  createService(
    "Toilette verstopft",
    "toilette-verstopft",
    "Rohrreinigung",
    "Schnelle Hilfe bei verstopfter Toilette",
    ["Verfügbarkeit und Ankunft telefonisch klären", "Hygienische Arbeitsweise", "Professionelle Ausrüstung", "Rohrzustand berücksichtigen", "Faire Preise"],
    "toilet"
  ),
  createService(
    "Waschbecken verstopft",
    "waschbecken-verstopft",
    "Rohrreinigung",
    "Professionelle Reinigung verstopfter Waschbecken",
    ["Effektive Beseitigung von Haaren und Ablagerungen", "Reinigung des Siphons", "Prüfung der Abflussleitungen", "Vorbeugende Tipps", "Termin abstimmen"],
    "sink"
  ),
  createService(
    "Badewanne verstopft",
    "badewanne-verstopft",
    "Rohrreinigung",
    "Schnelle Entstopfung der Badewanne",
    ["Professionelle Haarentfernung", "Reinigung des Ablaufsystems", "Keine Chemikalien nötig", "Schnelle Durchführung", "Hinweise zur weiteren Nutzung"],
    "bathtub"
  ),
  createService(
    "Dusche verstopft",
    "dusche-verstopft",
    "Rohrreinigung",
    "Duschablauf wieder frei machen",
    ["Schnelle Entstopfung", "Reinigung der Ablaufrinne", "Prüfung des Abflusssystems", "Vorbeugende Maßnahmen", "Saubere Arbeitsweise"],
    "shower"
  ),
  createService(
    "Küche Abfluss verstopft",
    "kueche-abfluss-verstopft",
    "Rohrreinigung",
    "Küchenabfluss schnell entstopfen",
    ["Entfernung von Fettablagerungen", "Reinigung des gesamten Abflusssystems", "Methode nach Rohrmaterial", "Geruchsbeseitigung", "Vorbeugende Beratung"],
    "kitchen"
  ),
  createService(
    "Urinal verstopft",
    "urinal-verstopft",
    "Rohrreinigung",
    "Urinalreinigung und Entstopfung",
    ["Schnelle gewerbliche Hilfe", "Entfernung von Urinstein", "Hygienische Arbeitsweise", "Diskrete Durchführung", "Wartungsverträge möglich"],
    "urinal"
  ),
  createService(
    "Fallrohr verstopft",
    "fallrohr-verstopft",
    "Rohrreinigung",
    "Fallrohrreinigung bei Verstopfung",
    ["Reinigung von Laub und Schmutz", "Hochdruckreinigung", "Prüfung des gesamten Systems", "Schadensvorbeugung", "Regelmäßige Wartung möglich"],
    "downpipe"
  ),
  createService(
    "Grundleitung verstopft",
    "grundleitung-verstopft",
    "Rohrreinigung",
    "Reinigung verstopfter Grundleitungen",
    ["Spezialausrüstung für Grundleitungen", "Hochdruck-Spülung", "Wurzelentfernung", "Kamerainspektion möglich", "Ursache und Vorsorge besprechen"],
    "foundation"
  ),
  createService(
    "Spülmaschine Abfluss verstopft",
    "spuelmaschine-abfluss-verstopft",
    "Rohrreinigung",
    "Spülmaschinenabfluss entstopfen",
    ["Schnelle Hilfe", "Prüfung der Anschlüsse", "Fettentfernung", "Geruchsbeseitigung", "Professionelle Reinigung"],
    "dishwasher"
  ),
  createService(
    "Waschmaschine Abfluss verstopft",
    "waschmaschine-abfluss-verstopft",
    "Rohrreinigung",
    "Waschmaschinenabfluss reinigen",
    ["Flusenverstopfungen lösen", "Anschlüsse prüfen", "Siphon reinigen", "Geruchsbeseitigung", "Vorbeugende Maßnahmen"],
    "washing"
  ),
  createService(
    "Bidet verstopft",
    "bidet-verstopft",
    "Rohrreinigung",
    "Bidet Abfluss entstopfen",
    ["Schnelle Entstopfung", "Hygienische Arbeitsweise", "Siphonreinigung", "Professionelle Ausrüstung", "Sauberes Arbeiten"],
    "bidet"
  ),
  createService(
    "Bodenablauf verstopft",
    "bodenablauf-verstopft",
    "Rohrreinigung",
    "Bodenablauf im Keller oder Bad entstopfen",
    ["Reinigung zugänglicher Bodenabläufe", "Keller und Garagen", "Badezimmer", "Hochdruckreinigung", "Geruchsbeseitigung"],
    "floor"
  ),
  createService(
    "Hebeanlage verstopft",
    "hebeanlage-verstopft",
    "Rohrreinigung",
    "Hebeanlage reinigen und entstopfen",
    ["Spezialreinigung", "Pumpenprüfung", "Wartungsumfang abstimmen", "Notdienst nach Verfügbarkeit", "Professionelle Ausrüstung"],
    "pump"
  ),
  createService(
    "Regenwasserleitung verstopft",
    "regenwasserleitung-verstopft",
    "Rohrreinigung",
    "Regenwasserleitung reinigen",
    ["Laubentfernung", "Hochdruckspülung", "Komplette Reinigung", "Schadensvorbeugung", "Regelmäßige Wartung"],
    "rain"
  ),
  createService(
    "Siphon verstopft",
    "siphon-verstopft",
    "Rohrreinigung",
    "Siphon reinigen und entstopfen",
    ["Schnelle Hilfe", "Professionelle Reinigung", "Dichtungsprüfung", "Ersatz bei Bedarf", "Faire Preise"],
    "siphon"
  ),
  createService(
    "Standrohr verstopft",
    "standrohr-verstopft",
    "Rohrreinigung",
    "Standrohr entstopfen",
    ["Spezialreinigung", "Hochdruckreinigung", "Kamerainspektion", "Professionelle Ausrüstung", "Hinweise zur weiteren Nutzung"],
    "standpipe"
  ),
  createService(
    "Kupferrohr verstopft",
    "kupferrohr-verstopft",
    "Rohrreinigung",
    "Kupferrohre schonend reinigen",
    ["Schonende Reinigung", "Material und Vorschäden berücksichtigen", "Spezialwerkzeug", "Professionelle Durchführung", "Befund und nächste Schritte"],
    "copper"
  ),
  createService(
    "Kunststoffrohr verstopft",
    "kunststoffrohr-verstopft",
    "Rohrreinigung",
    "Kunststoffrohre reinigen",
    ["Kunststofftyp berücksichtigen", "Schonende Methoden", "Hochdruckreinigung", "Zustand vorab prüfen", "Effektive Reinigung"],
    "plastic"
  ),
  createService(
    "Gussrohr verstopft",
    "gussrohr-verstopft",
    "Rohrreinigung",
    "Gussrohre reinigen und entstopfen",
    ["Spezialreinigung für Gussrohre", "Rostentfernung", "Ablagerungsbeseitigung", "Kamerainspektion", "Sanierungsberatung"],
    "castiron"
  ),

  // === KANALREINIGUNG ===
  createService(
    "Kanalreinigung",
    "kanalreinigung",
    "Kanalreinigung",
    "Professionelle Reinigung von Kanalsystemen",
    ["Hochdruck-Spültechnik", "Kamerainspektion nach Vereinbarung", "Ablagerungen im vereinbarten Abschnitt lösen", "Dokumentation des Zustands", "Regelmäßige Wartungsverträge"],
    "canal"
  ),
  createService(
    "Kanalinspektion",
    "kanalinspektion",
    "Kanalreinigung",
    "TV-Inspektion des Kanalsystems",
    ["HD-Kameratechnik", "Detaillierte Dokumentation", "Schadenserkennung", "Beratung zu Sanierungsmaßnahmen", "Protokollerstellung"],
    "camera"
  ),
  createService(
    "Kanalreinigung Privat",
    "kanalreinigung-privat",
    "Kanalreinigung",
    "Kanalreinigung für Privathaushalte",
    ["Komplette Hausreinigung", "Faire Privatkundenpreise", "Schnelle Terminvergabe", "Saubere Arbeitsweise", "Beratung inklusive"],
    "home"
  ),
  createService(
    "Kanalreinigung Gewerbe",
    "kanalreinigung-gewerbe",
    "Kanalreinigung",
    "Kanalreinigung für Gewerbebetriebe",
    ["Flexible Terminplanung", "Nacht- und Wochenendarbeit möglich", "Wartungsverträge", "Schnelle Notfallhilfe", "Professionelle Dokumentation"],
    "business"
  ),
  createService(
    "Wurzelentfernung",
    "wurzelentfernung",
    "Kanalreinigung",
    "Entfernung von Wurzeleinwuchs",
    ["Mechanische Wurzelfräse", "Schonung der Rohre", "Prävention von Neueinwuchs", "Kameraprüfung nach Vereinbarung", "Beratung zu Sanierung"],
    "tree"
  ),
  createService(
    "Fettabscheider Reinigung",
    "fettabscheider-reinigung",
    "Kanalreinigung",
    "Reinigung eines Fettabscheiders anfragen",
    ["Anlagentyp und Größe nennen", "Ausführenden Betrieb und Entsorgung klären", "Benötigte Nachweise vereinbaren"],
    "grease"
  ),
  createService(
    "Kanalspülung",
    "kanalspuelung",
    "Kanalreinigung",
    "Professionelle Kanalspülung mit Hochdruck",
    ["Spüldruck auf den Abschnitt abstimmen", "Durchmesser und Zugang prüfen", "Gründliche Reinigung", "Dokumentation", "Regelmäßige Wartung"],
    "flush"
  ),
  createService(
    "Schachtinspektion",
    "schachtinspektion",
    "Kanalreinigung",
    "Inspektion von Kanalschächten",
    ["Visuelle Prüfung", "Zustandserfassung", "Fotodokumentation", "Schadensbericht", "Sanierungsempfehlungen"],
    "manhole"
  ),
  createService(
    "Schachtreinigung",
    "schachtreinigung",
    "Kanalreinigung",
    "Reinigung von Kanalschächten",
    ["Komplette Reinigung", "Schlammentsorgung", "Hochdruckreinigung", "Regelmäßige Wartung", "Professionelle Ausführung"],
    "shaft"
  ),
  createService(
    "Sinkkastenreinigung",
    "sinkkastenreinigung",
    "Kanalreinigung",
    "Reinigung von Sinkkästen und Gullis",
    ["Laubentfernung", "Schlammentsorgung", "Hochdruckspülung", "Regelmäßige Wartung", "Zuständigkeit für den Ablauf klären"],
    "gully"
  ),
  createService(
    "Drainagereinigung",
    "drainagereinigung",
    "Kanalreinigung",
    "Reinigung von Drainagesystemen",
    ["Hochdruckspülung", "Wurzelentfernung", "Verstopfungsbeseitigung", "Funktionsprüfung", "Regelmäßige Wartung"],
    "drainage"
  ),
  createService(
    "Hofablauf reinigen",
    "hofablauf-reinigen",
    "Kanalreinigung",
    "Reinigung von Hofabläufen",
    ["Laub und Schmutz entfernen", "Hochdruckspülung", "Regelmäßige Wartung", "Ankunft telefonisch abstimmen", "Faire Preise"],
    "yard"
  ),
  createService(
    "Sammelgrube leeren",
    "sammelgrube-leeren",
    "Kanalreinigung",
    "Entleerung einer Sammelgrube anfragen",
    ["Grubengröße und Zufahrt nennen", "Zuständiges Entsorgungsunternehmen klären", "Termin und Nachweise bestätigen lassen"],
    "tank"
  ),
  createService(
    "Klärgrube leeren",
    "klaergrube-leeren",
    "Kanalreinigung",
    "Entleerung einer Klärgrube anfragen",
    ["Anlagentyp und bisherige Entleerung nennen", "Zuständiges Entsorgungsunternehmen klären", "Zufahrt und Nachweise abstimmen"],
    "septic"
  ),
  createService(
    "Zisterne reinigen",
    "zisterne-reinigen",
    "Kanalreinigung",
    "Reinigung von Zisternen",
    ["Komplette Reinigung", "Schlammentsorgung", "Desinfektion möglich", "Regelmäßige Wartung", "Professionelle Durchführung"],
    "cistern"
  ),

  // === ABFLUSSREINIGUNG ===
  createService(
    "Abflussreinigung",
    "abflussreinigung",
    "Abflussreinigung",
    "Schnelle und gründliche Abflussreinigung",
    ["Art des Ablaufs klären", "Schnelle Durchführung", "Gründliche Reinigung", "Keine versteckten Kosten", "Ergebnis besprechen"],
    "drain"
  ),
  createService(
    "Abfluss verstopft",
    "abfluss-verstopft",
    "Abflussreinigung",
    "Hilfe bei verstopftem Abfluss",
    ["Dringlichkeit klären", "Art des Ablaufs klären", "Professionelle Ausrüstung", "Saubere Arbeitsweise", "Faire Preise"],
    "blocked"
  ),
  createService(
    "Abfluss stinkt",
    "abfluss-stinkt",
    "Abflussreinigung",
    "Beseitigung von Geruchsproblemen",
    ["Ursachenforschung", "Gründliche Reinigung", "Geruchsbeseitigung", "Prüfung des Systems", "Hinweise zur weiteren Nutzung"],
    "smell"
  ),
  createService(
    "Abflussreinigung Hochdruck",
    "abflussreinigung-hochdruck",
    "Abflussreinigung",
    "Hochdruck-Spülung für hartnäckige Verstopfungen",
    ["Spüldruck auf den Abschnitt abstimmen", "Eignung für die Ablagerung prüfen", "Rohrzustand berücksichtigen", "Schnelle Durchführung", "Professionelle Ausrüstung"],
    "highpressure"
  ),
  createService(
    "Abflussreinigung mechanisch",
    "abflussreinigung-mechanisch",
    "Abflussreinigung",
    "Mechanische Rohrreinigung mit Spirale",
    ["Spiralreinigung", "Ideal für leichte bis mittlere Verstopfungen", "Kostengünstig", "Schnelle Durchführung", "Bewährte Methode"],
    "spiral"
  ),
  createService(
    "Abflussreinigung chemisch",
    "abflussreinigung-chemisch",
    "Abflussreinigung",
    "Chemische Abflussreinigung bei Bedarf",
    ["Für spezielle Fälle", "Eignung des Mittels für Material und Ablauf prüfen", "Fachgerechte Anwendung", "Effektiv gegen Fett", "Professionelle Durchführung"],
    "chemical"
  ),
  createService(
    "Rohrreinigung mit Spirale",
    "rohrreinigung-spirale",
    "Abflussreinigung",
    "Mechanische Reinigung mit Rohrreinigungsspirale",
    ["Flexibel einsetzbar", "Rohrdurchmesser klären", "Effektive Entstopfung", "Schnelle Durchführung", "Faire Preise"],
    "coil"
  ),
  createService(
    "Elektromechanische Reinigung",
    "elektromechanische-reinigung",
    "Abflussreinigung",
    "Elektrisch betriebene Rohrreinigung",
    ["Für hartnäckige Verstopfungen", "Leistungsstarke Geräte", "Zugänglichen Durchmesser prüfen", "Professionelle Ausrüstung", "Schnelle Ergebnisse"],
    "electric"
  ),

  // === NOTDIENST ===
  createService(
    "Rohrreinigung Notdienst",
    "rohrreinigung-notdienst",
    "Notdienst",
    "Anfrage bei dringenden Rohrverstopfungen",
    ["Problem und Adresse schildern", "Verfügbarkeit erfragen", "Mögliche Ankunft abstimmen", "Kosten vor Beauftragung klären"],
    "emergency"
  ),
  createService(
    "Notdienst Nacht",
    "notdienst-nacht",
    "Notdienst",
    "Notdienst für die Nacht anfragen",
    ["Störung und Zugang beschreiben", "Terminbestätigung abwarten", "Nachtzuschlag vorab klären"],
    "night"
  ),
  createService(
    "Notdienst Wochenende",
    "notdienst-wochenende",
    "Notdienst",
    "Notdienst am Wochenende oder Feiertag anfragen",
    ["Betroffene Anschlüsse nennen", "Verfügbarkeit erfragen", "Zeitabhängige Zuschläge vorab klären"],
    "weekend"
  ),
  createService(
    "Rohrbruch Notdienst",
    "rohrbruch-notdienst",
    "Notdienst",
    "Dringenden Rohrschaden melden",
    ["Wasser- und Abwasserleitung unterscheiden", "Zuständiges Unternehmen klären", "Sanitärreparatur gesondert beauftragen"],
    "burst"
  ),
  createService(
    "Wasserrohrbruch",
    "wasserrohrbruch",
    "Notdienst",
    "Anfrage bei vermutetem Wasserrohrbruch",
    ["Leckage aus sicherem Abstand beschreiben", "Zuständigkeit für Trinkwasserleitungen klären", "Ausführenden Installationsbetrieb bestätigen lassen"],
    "water"
  ),
  createService(
    "Überschwemmung Notdienst",
    "ueberschwemmung-notdienst",
    "Notdienst",
    "Rückstau oder Wassereintritt melden",
    ["Überflutete Bereiche meiden", "Bei unmittelbarer Gefahr für Menschen 112 wählen", "Wassereintritt von einem sicheren Ort beschreiben"],
    "flood"
  ),
  createService(
    "Keller überflutet",
    "keller-ueberflutet",
    "Notdienst",
    "Wassereintritt im Keller melden",
    ["Überfluteten Keller nicht betreten", "Bei unmittelbarer Gefahr für Menschen 112 wählen", "Betroffene Abläufe und Höhe des Wasserstands beschreiben, falls gefahrlos erkennbar"],
    "basement"
  ),
  createService(
    "Rückstau Notdienst",
    "rueckstau-notdienst",
    "Notdienst",
    "Kanalrückstau melden",
    ["Betroffene Anschlüsse nicht weiter nutzen", "Weitere betroffene Etagen nennen", "Zugang und Verfügbarkeit klären"],
    "backflow"
  ),
  createService(
    "Toilette läuft über",
    "toilette-laeuft-ueber",
    "Notdienst",
    "Notdienst bei überlaufender Toilette",
    ["Verfügbarkeit anfragen", "Hygienische Arbeitsweise", "Ankunft telefonisch abstimmen", "Professionelle Ausrüstung", "Faire Preise"],
    "overflow"
  ),
  createService(
    "Abwasser tritt aus",
    "abwasser-tritt-aus",
    "Notdienst",
    "Notdienst bei austretendem Abwasser",
    ["Termin nach Dringlichkeit abstimmen", "Hygienemaßnahmen", "Ursachenbeseitigung", "Reinigung", "Dringlichkeit melden"],
    "sewage"
  ),

  // === INSPEKTION ===
  createService(
    "Kamera-Inspektion",
    "kamera-inspektion",
    "Inspektion",
    "TV-Kamerabefahrung der Rohrleitungen",
    ["HD-Kameratechnik", "Aufzeichnung möglich", "Detaillierte Analyse", "Zustandsbericht", "Handlungsempfehlungen"],
    "camera"
  ),
  createService(
    "Dichtheitsprüfung",
    "dichtheitspruefung",
    "Inspektion",
    "Dichtheitsprüfung nach Prüfzweck anfragen",
    ["Anforderung der zuständigen Stelle nennen", "Prüfverfahren und Umfang klären", "Ausführenden Betrieb und erforderliche Nachweise bestätigen lassen"],
    "leak"
  ),
  createService(
    "Leckortung",
    "leckortung",
    "Inspektion",
    "Präzise Ortung von Leckagen",
    ["Geeignetes Ortungsverfahren klären", "Präzise Lokalisierung", "Verschiedene Verfahren", "Minimale Folgeschäden", "Schnelle Ergebnisse"],
    "location"
  ),
  createService(
    "Zustandserfassung",
    "zustandserfassung",
    "Inspektion",
    "Zustand zugänglicher Leitungsabschnitte dokumentieren",
    ["Komplette Systemerfassung", "Detaillierter Bericht", "Fotodokumentation", "Sanierungsplanung", "Kostenschätzung"],
    "report"
  ),
  createService(
    "Rohrortung",
    "rohrortung",
    "Inspektion",
    "Ortung unterirdischer Rohrleitungen",
    ["Präzise Ortung", "Verschiedene Techniken", "Dokumentation", "Vorschäden berücksichtigen", "Schnelle Ergebnisse"],
    "locate"
  ),
  createService(
    "Kanalbefahrung",
    "kanalbefahrung",
    "Inspektion",
    "TV-Befahrung des Kanalsystems",
    ["Kamerabefahrung nach Zugänglichkeit", "Zugänglichen Durchmesser prüfen", "Detaillierte Dokumentation", "Video-Aufzeichnung", "Expertenanalyse"],
    "tvsurvey"
  ),
  createService(
    "Schadensanalyse",
    "schadensanalyse",
    "Inspektion",
    "Analyse von Rohrschäden",
    ["Detaillierte Untersuchung", "Ursachenermittlung", "Fotodokumentation", "Sanierungsempfehlung", "Kostenprognose"],
    "analysis"
  ),
  createService(
    "Dichtigkeitsprüfung Abwasser",
    "dichtigkeitspruefung-abwasser",
    "Inspektion",
    "Prüfung der Abwasserleitung nach Vorgabe anfragen",
    ["Geforderten Nachweis benennen", "Prüfabschnitt bestimmen", "Ausführung und Protokoll vor Beauftragung abklären"],
    "sewertest"
  ),

  // === SANIERUNG ===
  createService(
    "Rohrsanierung",
    "rohrsanierung",
    "Sanierung",
    "Eignung einer grabenlosen Rohrsanierung prüfen",
    ["Grabenlose Sanierung", "Inliner-Verfahren", "Zugang und Auswirkungen vorab klären", "Materialwahl nach Leitungszustand", "Kostenrahmen abstimmen", "Voraussetzungen und ausführenden Betrieb vor der Vergabe klären"],
    "repair"
  ),
  createService(
    "Kanalsanierung",
    "kanalsanierung",
    "Sanierung",
    "Mögliche Sanierung des Kanalsystems klären",
    ["Verschiedene Sanierungsverfahren", "Individuelle Lösungen", "Befund und Leistungsumfang erläutern", "Dokumentation", "Voraussetzungen und ausführenden Betrieb vor der Vergabe klären"],
    "construction"
  ),
  createService(
    "Inliner Sanierung",
    "inliner-sanierung",
    "Sanierung",
    "Schlauchrelining für Rohrleitungen",
    ["Rohr-im-Rohr-Verfahren", "Grabenlose Option nach Befund", "Material und Einsatzbedingungen prüfen", "Rohrtyp und Zustand prüfen", "Voraussetzungen und ausführenden Betrieb vor der Vergabe klären"],
    "liner"
  ),
  createService(
    "Partielle Reparatur",
    "partielle-reparatur",
    "Sanierung",
    "Punktuelle Reparatur von Rohrschäden",
    ["Gezielte Reparatur", "Verschiedene Verfahren", "Rohrtyp und Zustand prüfen", "Voraussetzungen und ausführenden Betrieb vor der Vergabe klären"],
    "partial"
  ),
  createService(
    "Kurzliner",
    "kurzliner",
    "Sanierung",
    "Punktuelle Sanierung mit Kurzliner",
    ["Für lokale Schäden", "Zugänglichkeit prüfen", "Voraussetzungen und ausführenden Betrieb vor der Vergabe klären"],
    "shortliner"
  ),
  createService(
    "Schlauchlining",
    "schlauchlining",
    "Sanierung",
    "Komplettsanierung mit Schlauchliner",
    ["Eignung des betroffenen Abschnitts prüfen", "Grabenlos", "Für lange Strecken", "Hohe Belastbarkeit", "Eignung und Materialdaten prüfen", "Voraussetzungen und ausführenden Betrieb vor der Vergabe klären"],
    "sliplining"
  ),
  createService(
    "Rohrauskleidung",
    "rohrauskleidung",
    "Sanierung",
    "Auskleidung beschädigter Rohre",
    ["Epoxidharz-Beschichtung", "Materialeignung prüfen", "Korrosionsschutz", "Voraussetzungen und ausführenden Betrieb vor der Vergabe klären"],
    "lining"
  ),
  createService(
    "Muffen­sanierung",
    "muffensanierung",
    "Sanierung",
    "Sanierung undichter Rohrverbindungen",
    ["Abdichtung von Muffen", "Grabenlose Ausführung prüfen", "Nächste Schritte bei erneutem Befund", "Voraussetzungen und ausführenden Betrieb vor der Vergabe klären"],
    "joint"
  ),
  createService(
    "Rissreparatur",
    "rissreparatur",
    "Sanierung",
    "Reparatur von Rohrrissen",
    ["Präzise Reparatur", "Grabenlos möglich", "Verschiedene Verfahren", "Langlebige Lösung", "Dokumentation", "Voraussetzungen und ausführenden Betrieb vor der Vergabe klären"],
    "crack"
  ),
  createService(
    "Rohrbruch Sanierung",
    "rohrbruch-sanierung",
    "Sanierung",
    "Sanierung nach Rohrbruch",
    ["Komplette Instandsetzung", "Grabenlose Optionen", "Abnahme und Dokumentation", "Schadensdokumentation", "Voraussetzungen und ausführenden Betrieb vor der Vergabe klären"],
    "burstsanierung"
  ),

  // === WARTUNG ===
  createService(
    "Rohrreinigung Wartung",
    "rohrreinigung-wartung",
    "Wartung",
    "Regelmäßige Wartung der Rohrleitungen",
    ["Vorbeugende Reinigung", "Wartungsverträge", "Regelmäßige Termine", "Kostenrahmen abstimmen", "Dokumentation"],
    "maintenance"
  ),
  createService(
    "Kanalwartung",
    "kanalwartung",
    "Wartung",
    "Regelmäßige Wartung des Kanalsystems",
    ["Inspektion und Reinigung", "Früherkennung von Schäden", "Wartungsverträge", "Dokumentation", "Kostenoptimierung"],
    "canalmaint"
  ),
  createService(
    "Wartungsvertrag",
    "wartungsvertrag",
    "Wartung",
    "Individuelle Wartungsverträge",
    ["Flexible Intervalle", "Fixpreise", "Priorität bei Notfällen", "Dokumentation", "Kostenrahmen abstimmen"],
    "contract"
  ),
  createService(
    "Abfluss Wartung",
    "abfluss-wartung",
    "Wartung",
    "Regelmäßige Abflusswartung",
    ["Vorbeugende Reinigung", "Geruchsvermeidung", "Verstopfungsprävention", "Flexible Termine", "Faire Preise"],
    "drainmaint"
  ),
  createService(
    "Hebeanlage Wartung",
    "hebeanlage-wartung",
    "Wartung",
    "Wartung von Hebeanlagen",
    ["Regelmäßige Prüfung", "Pumpencheck", "Schwimmerschalter Test", "Reinigung", "Dokumentation"],
    "pumpmaint"
  ),
  createService(
    "Fettabscheider Wartung",
    "fettabscheider-wartung",
    "Wartung",
    "Wartung eines Fettabscheiders anfragen",
    ["Betriebsbuch und Anlagentyp bereithalten", "Wartung, Entleerung und Prüfung unterscheiden", "Ausführung und Nachweise vorab bestätigen lassen"],
    "greasemaint"
  ),
  createService(
    "Rückstauklappe Wartung",
    "rueckstauklappe-wartung",
    "Wartung",
    "Wartung von Rückstauklappen",
    ["Funktionsprüfung", "Reinigung", "Dichtungsprüfung", "Regelmäßige Termine", "Dokumentation"],
    "backflopmaint"
  ),

  // === SPEZIALREINIGUNG ===
  createService(
    "Industriereinigung",
    "industriereinigung",
    "Spezialreinigung",
    "Rohrreinigung für Industriebetriebe",
    ["Große Rohrdurchmesser", "Spezialausrüstung", "Flexible Termine", "Auswirkungen auf die Produktion abstimmen", "Professionelle Dokumentation"],
    "industry"
  ),
  createService(
    "Gastronomie Reinigung",
    "gastronomie-reinigung",
    "Spezialreinigung",
    "Rohrreinigung für Gastronomie",
    ["Fettentfernung", "Hygienische Arbeitsweise", "Flexible Termine", "Wartungsverträge", "Schnelle Hilfe"],
    "restaurant"
  ),
  createService(
    "Hotel Rohrreinigung",
    "hotel-rohrreinigung",
    "Spezialreinigung",
    "Rohrreinigung für Hotels",
    ["Diskrete Durchführung", "Zugang mit dem Betrieb abstimmen", "Schnelle Bearbeitung", "Termin nach Verfügbarkeit", "Professioneller Service"],
    "hotel"
  ),
  createService(
    "Krankenhaus Rohrreinigung",
    "krankenhaus-rohrreinigung",
    "Spezialreinigung",
    "Rohrreinigung für Krankenhäuser",
    ["Hygienevorgaben des Objekts klären", "Diskrete Durchführung", "Flexible Termine", "Einsatzfenster abstimmen", "Dokumentation"],
    "hospital"
  ),
  createService(
    "Schule Rohrreinigung",
    "schule-rohrreinigung",
    "Spezialreinigung",
    "Rohrreinigung für Schulen",
    ["Arbeiten in Ferienzeiten", "Schnelle Durchführung", "Faire Preise", "Wartungsverträge", "Professioneller Service"],
    "school"
  ),
  createService(
    "Wohnanlage Rohrreinigung",
    "wohnanlage-rohrreinigung",
    "Spezialreinigung",
    "Rohrreinigung für Wohnanlagen",
    ["Alle Wohneinheiten", "Koordinierte Durchführung", "Wartungsverträge", "Faire Preise", "Professioneller Service"],
    "apartment"
  ),
  createService(
    "Altenheim Rohrreinigung",
    "altenheim-rohrreinigung",
    "Spezialreinigung",
    "Rohrreinigung für Altenheime",
    ["Sensible Durchführung", "Zugang mit dem Betrieb abstimmen", "Hygienevorgaben des Objekts klären", "Flexible Termine", "Professioneller Service"],
    "elderly"
  ),
  createService(
    "Tankstelle Rohrreinigung",
    "tankstelle-rohrreinigung",
    "Spezialreinigung",
    "Abflussreinigung auf Tankstellengeländen anfragen",
    ["Zugang und betriebliche Freigabe klären", "Arbeiten am Abscheider gesondert prüfen", "Ausführung und Entsorgungsnachweise vereinbaren"],
    "gasstation"
  ),
  createService(
    "Autowerkstatt Rohrreinigung",
    "autowerkstatt-rohrreinigung",
    "Spezialreinigung",
    "Entwässerung einer Autowerkstatt prüfen lassen",
    ["Betroffene Leitung und Abscheidertyp nennen", "Wartung und Entsorgung mit dem zuständigen Betrieb klären", "Zugang und Dokumentation vereinbaren"],
    "workshop"
  ),
  createService(
    "Supermarkt Rohrreinigung",
    "supermarkt-rohrreinigung",
    "Spezialreinigung",
    "Rohrreinigung für Supermärkte",
    ["Außerhalb der Öffnungszeiten", "Schnelle Durchführung", "Betroffenes Abflusssystem bestimmen", "Wartungsverträge", "Faire Preise"],
    "supermarket"
  ),
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}

export function getServicesByCategory(category: string): Service[] {
  return services.filter((service) => service.category === category);
}

export function getMainServices(): Service[] {
  return services.filter((service) =>
    ["rohrreinigung", "kanalreinigung", "abflussreinigung", "rohrreinigung-notdienst"].includes(service.slug)
  );
}

export function getAllServiceSlugs(): string[] {
  return services.map((service) => service.slug);
}

export function searchServices(query: string): Service[] {
  const searchTerm = query.toLowerCase();
  return services.filter(
    (service) =>
      service.name.toLowerCase().includes(searchTerm) ||
      service.slug.toLowerCase().includes(searchTerm) ||
      service.category.toLowerCase().includes(searchTerm) ||
      service.shortDescription.toLowerCase().includes(searchTerm)
  );
}

export function getServicesSortedByCategory(): Service[] {
  return [...services].sort((a, b) => a.category.localeCompare(b.category, 'de'));
}

export function getServicesSortedByName(): Service[] {
  return [...services].sort((a, b) => a.name.localeCompare(b.name, 'de'));
}

// إجمالي الخدمات
export const totalServices = services.length;
