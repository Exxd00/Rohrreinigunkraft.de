import { cameraReportPriceFrom, emergencySurchargeText } from "./assessment-pricing";
import { company } from "./company";

/**
 * Enhanced service content for AEO optimization
 * Adds depth to service pages with:
 * - Problem consequences ("Was passiert wenn...")
 * - Urgency indicators ("Wann ist es ernst?")
 * - Common causes
 * - DIY tips (when to try vs. when to call)
 * - FAQ for each service
 */

export interface EnhancedServiceContent {
  slug: string;
  heroHeadline: string;
  heroSubheadline: string;
  consequences: {
    title: string;
    items: string[];
    urgentWarning: string;
  };
  whenSerious: {
    title: string;
    signs: string[];
    callImmediately: string[];
  };
  causes: {
    title: string;
    common: { cause: string; solution: string }[];
  };
  diyTips: {
    title: string;
    canTry: string[];
    dontDo: string[];
    callWhen: string;
  };
  process: {
    title: string;
    steps: { step: number; title: string; description: string }[];
  };
  faq: { question: string; answer: string }[];
}

export const enhancedServiceContent: Record<string, EnhancedServiceContent> = {
  "toilette-verstopft": {
    slug: "toilette-verstopft",
    heroHeadline: "Toilette verstopft?",
    heroSubheadline: "Wir besprechen die passende Hilfe und den Preis vor Arbeitsbeginn.",
    consequences: {
      title: "Was passiert, wenn Sie warten?",
      items: [
        "Wasser kann überlaufen und Boden/Decke beschädigen",
        "Bakterien und Keime breiten sich aus",
        "Geruchsbelästigung wird stärker",
        "Verstopfung kann tiefer wandern und teurer werden",
        "Bei Mehrfamilienhaus: Nachbarn betroffen",
      ],
      urgentWarning: "Bei drohendem Überlauf: Sofort handeln! Benutzen Sie betroffene Abläufe vorerst nicht."
    },
    whenSerious: {
      title: "Wann ist es ernst?",
      signs: [
        "Wasser steigt nach dem Spülen und sinkt sehr langsam",
        "Gluckernde Geräusche aus anderen Abflüssen",
        "Unangenehmer Geruch trotz Lüften",
        "Wasser tritt an anderen Stellen aus",
      ],
      callImmediately: [
        "Wasser droht überzulaufen",
        "Braunes Wasser kommt aus der Toilette",
        "Mehrere Abflüsse gleichzeitig verstopft",
        "Abwasser drückt aus Bodenablauf",
      ]
    },
    causes: {
      title: "Typische Ursachen",
      common: [
        { cause: "Feuchttücher (auch 'spülbare'!)", solution: "Nie ins WC – immer in den Mülleimer" },
        { cause: "Zu viel Toilettenpapier", solution: "Weniger auf einmal, mehrmals spülen" },
        { cause: "Hygieneartikel/Binden", solution: "Gehören in den Restmüll" },
        { cause: "Kinderspielzeug/Fremdkörper", solution: "WC-Deckel immer schließen" },
        { cause: "Kalk- und Urinstein", solution: "Regelmäßige Reinigung, bei Bedarf Entkalkung" },
      ]
    },
    diyTips: {
      title: "Was können Sie selbst versuchen?",
      canTry: [
        "Einen Pümpel nur ohne vorherigen Einsatz chemischer Reiniger und bei leichtem Rückstau verwenden",
        "Bei steigendem Wasser nicht erneut spülen",
      ],
      dontDo: [
        "KEINE chemischen Rohrreiniger – schädigen Rohre und Umwelt",
        "NICHT mit Draht oder spitzen Gegenständen stochern",
        "NICHT weiter spülen wenn Wasser steigt",
      ],
      callWhen: "Wenn der Pümpel nach 3-4 Versuchen nicht hilft oder das Problem wiederkehrt – rufen Sie uns an."
    },
    process: {
      title: "So läuft unser Einsatz ab",
      steps: [
        { step: 1, title: "Anruf", description: "Sie schildern das Problem. Wir nennen die voraussichtliche Ankunftszeit." },
        { step: 2, title: "Diagnose", description: "Vor Ort prüfen wir die Situation – kostenlos." },
        { step: 3, title: "Festpreis", description: "Wir nennen den genauen Preis. Erst dann entscheiden Sie." },
        { step: 4, title: "Reinigung", description: "Mit Spirale oder Hochdruck beseitigen wir die Verstopfung." },
        { step: 5, title: "Prüfung", description: "Funktionstest – erst wenn alles läuft, sind wir fertig." },
      ]
    },
    faq: [
      {
        question: "Wie lange dauert die Entstopfung einer Toilette?",
        answer: "Die Dauer hängt von Lage und Ursache der Blockade ab. Nach der ersten Einschätzung klären wir mit Ihnen den voraussichtlichen Aufwand."
      },
      {
        question: "Kann die Verstopfung wiederkommen?",
        answer: "Verstopfungen können erneut auftreten. Bei wiederkehrenden Beschwerden kann eine Kameraaufnahme Hinweise auf tiefer liegende Ursachen geben."
      },
      {
        question: "Machen Sie auch am Sonntag Toiletten frei?",
        answer: "Ob ein Einsatz an einem Sonn- oder Feiertag möglich ist und welche Zuschläge gelten, erfahren Sie bei der Terminvereinbarung."
      },
    ]
  },

  "rohrreinigung-notdienst": {
    slug: "rohrreinigung-notdienst",
    heroHeadline: "Rohr-Notfall?",
    heroSubheadline: "Verfügbarkeit und mögliche Ankunft telefonisch klären.",
    consequences: {
      title: "Warum jetzt handeln?",
      items: [
        "Austretendes Wasser kann Böden und Wände schädigen",
        "Durchnässte Böden und Wände können Schimmel bilden",
        "Abwasser enthält Bakterien – Gesundheitsrisiko",
        "In Mehrfamilienhäusern können weitere Wohnungen betroffen sein",
        "Dokumentation kann für Eigentümer und Versicherung hilfreich sein",
      ],
      urgentWarning: "Betreten Sie keine überfluteten Räume. Bei unmittelbarer Gefahr für Menschen wählen Sie 112."
    },
    whenSerious: {
      title: "Das ist ein Notfall:",
      signs: [
        "Wasser tritt aus Rohren oder Abflüssen aus",
        "Abwasser drückt zurück (Rückstau)",
        "Überschwemmung im Keller",
        "Die einzige Toilette ist unbenutzbar",
      ],
      callImmediately: [
        "Wasser läuft unkontrolliert",
        "Starker Abwassergeruch",
        "Geräusche aus den Rohren (Gluckern, Blubbern)",
        "Feuchte Stellen an Wänden erscheinen plötzlich",
      ]
    },
    causes: {
      title: "Häufige Notfall-Ursachen",
      common: [
        { cause: "Verstopfung im Hauptkanal", solution: "Hochdruck-Spülung" },
        { cause: "Wurzeleinwuchs", solution: "Wurzelfräse + Inspektion" },
        { cause: "Rohrbruch", solution: "Lokalisierung + Reparatur" },
        { cause: "Fremdkörper im System", solution: "Kamera + Bergung" },
        { cause: "Fettablagerungen (Gewerbe)", solution: "Fettlöser + Hochdruck" },
      ]
    },
    diyTips: {
      title: "Sofortmaßnahmen bis wir da sind",
      canTry: [
        "Wasserzulauf nur dann stoppen, wenn das gefahrlos möglich ist",
        "Betroffene Abflüsse nicht mehr benutzen",
        "Überflutete Räume und elektrische Anlagen meiden",
        "Bei Verdacht auf Erdgas das Gebäude verlassen und den Gasnetzbetreiber von draußen verständigen",
        "Beobachtungen von einem sicheren Ort aus notieren",
      ],
      dontDo: [
        "Nicht weiter spülen oder Wasser laufen lassen",
        "Keine elektrischen Geräte im Wasser betreiben",
        "Nicht selbst an Rohren herumschrauben",
      ],
      callWhen: "Bei Rückstau oder Wasseraustritt können Sie die Situation telefonisch schildern. Bei unmittelbarer Gefahr für Menschen wählen Sie 112."
    },
    process: {
      title: "Unser Notdienst-Ablauf",
      steps: [
        { step: 1, title: "Anfrage", description: "Schildern Sie die Störung und nennen Sie Ihre Adresse." },
        { step: 2, title: "Ankunft klären", description: "Adresse, Verkehr und aktuelle Verfügbarkeit bestimmen die Ankunftszeit." },
        { step: 3, title: "Schadenbegrenzung", description: "Erst das Wasser stoppen, dann Ursache finden." },
        { step: 4, title: "Festpreis", description: "Auch im Notfall: Preis vor Arbeitsbeginn." },
        { step: 5, title: "Dokumentation", description: "Befund und vereinbarte Dokumentation besprechen." },
      ]
    },
    faq: [
      {
        question: "Ist der Notdienst nachts teurer?",
        answer: emergencySurchargeText
      },
      {
        question: "Wie schnell können Sie da sein?",
        answer: "Die voraussichtliche Ankunft klären wir telefonisch anhand Ihrer Adresse, der Verkehrslage und der aktuellen Verfügbarkeit."
      },
      {
        question: "Zahlt meine Versicherung?",
        answer: "Das hängt von Ihrer Police ab. Wir erstellen eine detaillierte Dokumentation, die Sie bei Ihrer Versicherung einreichen können."
      },
    ]
  },

  "kanalreinigung": {
    slug: "kanalreinigung",
    heroHeadline: "Kanal verstopft?",
    heroSubheadline: "Professionelle Kanalreinigung mit Hochdruck – Festpreis vor Arbeitsbeginn.",
    consequences: {
      title: "Was passiert bei verstopftem Kanal?",
      items: [
        "Rückstau: Abwasser drückt in Haus zurück",
        "Überschwemmung von Keller und Tiefgarage möglich",
        "Schäden an Bausubstanz durch stehendes Wasser",
        "Gesundheitsrisiko durch Bakterien und Keime",
        "Geruchsbelästigung in der gesamten Umgebung",
      ],
      urgentWarning: "Ein verstopfter Kanal betrifft oft das ganze Haus. Nutzen Sie betroffene Anschlüsse bis zur Klärung nicht weiter."
    },
    whenSerious: {
      title: "Anzeichen für Kanalprobleme",
      signs: [
        "Mehrere Abflüsse gleichzeitig langsam",
        "Gluckern aus Toilette wenn Waschmaschine läuft",
        "Wasser im Bodenablauf steigt",
        "Unangenehmer Geruch im Keller",
      ],
      callImmediately: [
        "Abwasser tritt aus Bodenablauf aus",
        "Toilette im Erdgeschoss blubbert",
        "Wasser steht im Revisionsschacht",
        "Mehrere Wohnungen gleichzeitig betroffen",
      ]
    },
    causes: {
      title: "Typische Kanalverstopfungen",
      common: [
        { cause: "Wurzeleinwuchs", solution: "Wurzelfräse, danach Inspektion" },
        { cause: "Fett- und Seifenablagerungen", solution: "Hochdruck-Spülung" },
        { cause: "Fremdkörper", solution: "Kamera-Ortung und Bergung" },
        { cause: "Rohrversatz/Bruch", solution: "Inspektion, ggf. Sanierung" },
        { cause: "Sedimente und Schlamm", solution: "Regelmäßige Wartungsspülung" },
      ]
    },
    diyTips: {
      title: "Können Sie selbst etwas tun?",
      canTry: [
        "Die Lage eines vorhandenen Revisionsschachts aus sicherer Entfernung beschreiben",
        "Keine weiteren Abflüsse benutzen",
        "Dokumentieren Sie die Situation (Fotos)",
      ],
      dontDo: [
        "NICHT selbst in den Kanal einsteigen – Erstickungsgefahr!",
        "Keine chemischen Reiniger in den Kanal schütten",
        "Nicht mit Gartenschlauch versuchen zu spülen",
      ],
      callWhen: "Bei Kanalverstopfungen ist professionelles Equipment erforderlich. Rufen Sie uns an."
    },
    process: {
      title: "Ablauf der Kanalreinigung",
      steps: [
        { step: 1, title: "Bestandsaufnahme", description: "Wir prüfen Schächte und Zugänge." },
        { step: 2, title: "Kamera (optional)", description: "Bei Bedarf Inspektion zur Ursachenfindung." },
        { step: 3, title: "Festpreis", description: "Sie wissen den Preis, bevor wir starten." },
        { step: 4, title: "Hochdruck-Spülung", description: "Die Spültechnik richtet sich nach Rohrmaterial, Zugänglichkeit und Befund." },
        { step: 5, title: "Kontrolle", description: "Abschließende Prüfung des Abflusses." },
      ]
    },
    faq: [
      {
        question: "Wie oft sollte der Kanal gereinigt werden?",
        answer: "Ein sinnvolles Intervall richtet sich nach Nutzung, Leitungszustand und früheren Befunden."
      },
      {
        question: "Kann Hochdruck meine Rohre beschädigen?",
        answer: "Vorgeschädigte Leitungen können empfindlich sein. Druck und Verfahren müssen zu Material und Zustand passen."
      },
      {
        question: "Reinigen Sie auch bei Wohnungseigentümergemeinschaften?",
        answer: "Für WEGs und Hausverwaltungen können Sie Angebote für einzelne Einsätze und regelmäßige Wartung anfragen."
      },
    ]
  },

  "kamera-inspektion": {
    slug: "kamera-inspektion",
    heroHeadline: "Rohrproblem? Sehen statt raten.",
    heroSubheadline: "TV-Kamera-Inspektion zeigt genau, was im Rohr los ist.",
    consequences: {
      title: "Warum eine Inspektion sinnvoll ist",
      items: [
        "Exakte Ursachenfindung statt Vermutungen",
        "Verhindert unnötige Reparaturen",
        "Dokumentation für Versicherung oder Vermieter",
        "Früherkennung von Schäden spart Kosten",
        "Wichtig vor Hauskauf oder Sanierung",
      ],
      urgentWarning: "Bei wiederkehrenden Verstopfungen kann eine Inspektion helfen, die Ursache einzugrenzen."
    },
    whenSerious: {
      title: "Wann eine Inspektion empfohlen wird",
      signs: [
        "Verstopfung kehrt immer wieder",
        "Unklare Ursache trotz Reinigung",
        "Verdacht auf Rohrschaden oder Wurzeln",
        "Vor Kauf oder Verkauf einer Immobilie",
      ],
      callImmediately: [
        "Plötzlicher Anstieg der Wasserschäden",
        "Verdacht auf Rohrbruch",
        "Unerklärlicher Wasserverlust",
        "Geruch ohne erkennbare Ursache",
      ]
    },
    causes: {
      title: "Was die Kamera findet",
      common: [
        { cause: "Wurzeleinwuchs", solution: "Sichtbar machen, dann gezielt entfernen" },
        { cause: "Rohrversatz", solution: "Exakte Position für Reparatur" },
        { cause: "Risse und Brüche", solution: "Dokumentation für Sanierungsplanung" },
        { cause: "Ablagerungen", solution: "Art und Umfang erkennen" },
        { cause: "Fremdkörper", solution: "Lokalisieren und bergen" },
      ]
    },
    diyTips: {
      title: "Kann ich das selbst prüfen?",
      canTry: [
        "Sichtprüfung an Revisionsschächten",
        "Dokumentation der Symptome (wann, wo, wie oft)",
        "Fotos von sichtbaren Problemen machen",
      ],
      dontDo: [
        "Keine Taschenlampen in Rohre stecken (Verlustgefahr)",
        "Nicht blind Chemie in Rohre schütten",
        "Nicht raten – eine Inspektion kostet weniger als eine falsche Reparatur",
      ],
      callWhen: "Für eine professionelle Inspektion mit HD-Kamera und Dokumentation."
    },
    process: {
      title: "Ablauf der Kamera-Inspektion",
      steps: [
        { step: 1, title: "Ziel und Preis klären", description: "Bevor Sie die Kamerafahrt beauftragen, erklären wir Ihnen, was wir damit in Ihrer Leitung prüfen können und was die Untersuchung kostet." },
        { step: 2, title: "Kamerafahrt", description: "HD-Kamera zeigt live, was im Rohr ist." },
        { step: 3, title: "Dokumentation", description: "Fotos und Video der relevanten Stellen." },
        { step: 4, title: "Auswertung", description: "Wir erklären Ihnen, was wir gefunden haben." },
        { step: 5, title: "Empfehlung", description: "Beim Paket mit Befundbericht erhalten Sie unsere Empfehlungen schriftlich." },
      ]
    },
    faq: [
      {
        question: "Was kostet eine Kamera-Inspektion?",
        answer: `Die TV-Inspektion beginnt bei ${company.pricing.services.kameraInspektion.from} €. Eine Kamerabefahrung mit schriftlichem Befundbericht kostet ab ${cameraReportPriceFrom} €.`
      },
      {
        question: "Bekomme ich die Aufnahmen?",
        answer: "Beim Paket mit Befundbericht erhalten Sie die Aufnahmen zusammen mit unserer schriftlichen Auswertung."
      },
      {
        question: "Wie weit kann die Kamera ins Rohr?",
        answer: "Die erreichbare Strecke hängt vom Rohrdurchmesser, Verlauf, Zustand und gewählten Zugang ab. Nennen Sie bei der Anfrage die gewünschte Untersuchungslänge."
      },
    ]
  },

  "abflussreinigung": {
    slug: "abflussreinigung",
    heroHeadline: "Abfluss verstopft?",
    heroSubheadline: "Schnelle Hilfe für Küche, Bad und Dusche – Festpreis nach Diagnose.",
    consequences: {
      title: "Was passiert bei verstopftem Abfluss?",
      items: [
        "Wasser staut sich und kann überlaufen",
        "Schlechte Gerüche breiten sich aus",
        "Bakterien und Schimmel können entstehen",
        "Bei Küche: Hygieneproblem mit Lebensmitteln",
        "Verstopfung wandert tiefer – wird teurer",
      ],
      urgentWarning: "Wenn Wasser zurückstaut, verwenden Sie den betroffenen Anschluss vorerst nicht."
    },
    whenSerious: {
      title: "Wann sollten Sie handeln?",
      signs: [
        "Wasser läuft nur noch langsam ab",
        "Gluckernde Geräusche beim Ablaufen",
        "Unangenehmer Geruch aus dem Abfluss",
        "Wasser staut sich beim Händewaschen",
      ],
      callImmediately: [
        "Wasser läuft gar nicht mehr ab",
        "Abfluss 'blubbert' zurück",
        "Übler Geruch trotz Reinigung",
        "Mehrere Abflüsse gleichzeitig betroffen",
      ]
    },
    causes: {
      title: "Typische Ursachen nach Ort",
      common: [
        { cause: "Bad: Haare und Seifenreste", solution: "Spirale oder Hochdruck" },
        { cause: "Küche: Fett und Speisereste", solution: "Fettlösung + Spülung" },
        { cause: "Dusche: Haare in der Ablaufrinne", solution: "Reinigung + Sieb empfohlen" },
        { cause: "Waschbecken: Zahnpasta-Ablagerungen", solution: "Siphonreinigung" },
        { cause: "Alle: Zu kleine Fallrohre (Altbau)", solution: "Regelmäßige Wartung" },
      ]
    },
    diyTips: {
      title: "Erste Hilfe für leichte Fälle",
      canTry: [
        "Pümpel bei einer leichten Blockade nur einsetzen, wenn kein chemischer Reiniger im Ablauf ist",
        "Siphon unter dem Waschbecken reinigen",
        "Haarsieb regelmäßig leeren",
      ],
      dontDo: [
        "KEINE Chemie-Reiniger – schädigen Rohre und Umwelt",
        "KEIN kochendes Wasser bei Kunststoffrohren",
        "NICHT mit Draht stochern – kann Rohre beschädigen",
      ],
      callWhen: "Wenn der Pümpel nicht hilft oder das Problem immer wiederkommt."
    },
    process: {
      title: "So reinigen wir Ihren Abfluss",
      steps: [
        { step: 1, title: "Diagnose", description: "Wir finden heraus, wo und was verstopft." },
        { step: 2, title: "Festpreis", description: "Sie erfahren den Preis vor der Arbeit." },
        { step: 3, title: "Reinigung", description: "Mit Spirale oder Hochdruck – je nach Bedarf." },
        { step: 4, title: "Test", description: "Wir prüfen, ob alles wieder frei abläuft." },
        { step: 5, title: "Tipps", description: "Wir zeigen, wie Sie vorbeugen können." },
      ]
    },
    faq: [
      {
        question: "Muss der ganze Abfluss freigelegt werden?",
        answer: "Häufig ist eine Reinigung über einen vorhandenen Zugang möglich. Falls weitere Arbeiten nötig werden, klären wir Umfang und Kosten vorab."
      },
      {
        question: "Hilft ein chemischer Rohrreiniger?",
        answer: "Kurzfristig vielleicht, langfristig schädigt er Ihre Rohre und die Umwelt. Wir raten davon ab."
      },
      {
        question: "Wie kann ich Verstopfungen vorbeugen?",
        answer: "Haarsiebe verwenden und Speisereste oder Fett getrennt entsorgen."
      },
    ]
  },

  "rohrreinigung": {
    slug: "rohrreinigung",
    heroHeadline: "Rohr verstopft?",
    heroSubheadline: "Professionelle Rohrreinigung – Sie wissen den Preis, bevor wir anfangen.",
    consequences: {
      title: "Was passiert bei verstopften Rohren?",
      items: [
        "Abwasser staut sich und kann überlaufen",
        "Unangenehme Gerüche im ganzen Haus",
        "Verstopfung wandert tiefer ins System",
        "Ohne Behandlung: Rohrschäden möglich",
        "Hygienische Probleme für die ganze Familie",
      ],
      urgentWarning: "Beobachten Sie, ob mehrere Anschlüsse betroffen sind. Vermeiden Sie bei Rückstau weiteren Zulauf."
    },
    whenSerious: {
      title: "Wann ist professionelle Hilfe nötig?",
      signs: [
        "Wasser läuft langsamer ab als normal",
        "Gluckernde Geräusche aus Abflüssen",
        "Unangenehmer Geruch trotz Reinigung",
        "Das Problem tritt wiederholt auf",
      ],
      callImmediately: [
        "Wasser tritt aus Rohren aus",
        "Mehrere Abflüsse gleichzeitig verstopft",
        "Rückstau aus Bodenabläufen",
        "Die einzige Toilette ist unbenutzbar",
      ]
    },
    causes: {
      title: "Häufige Ursachen für Verstopfungen",
      common: [
        { cause: "Haare und Seifenreste (Bad)", solution: "Spiralreinigung" },
        { cause: "Fett und Essensreste (Küche)", solution: "Hochdruck + Fettlöser" },
        { cause: "Feuchttücher und Hygieneartikel", solution: "Mechanische Entfernung" },
        { cause: "Kalk und Ablagerungen (Altbau)", solution: "Regelmäßige Wartung" },
        { cause: "Wurzeleinwuchs (Hauptleitung)", solution: "Wurzelfräse + Inspektion" },
      ]
    },
    diyTips: {
      title: "Was Sie selbst versuchen können",
      canTry: [
        "Pümpel bei einer leichten Blockade nur einsetzen, wenn kein chemischer Reiniger im Ablauf ist",
        "Haarsiebe regelmäßig leeren",
        "Siphon reinigen (unter Waschbecken)",
      ],
      dontDo: [
        "KEINE chemischen Rohrreiniger – schädlich für Rohre",
        "NICHT mit Draht oder spitzen Gegenständen stochern",
        "NICHT bei tiefen Verstopfungen selbst probieren",
      ],
      callWhen: "Wenn der Pümpel nicht hilft oder die Verstopfung tiefer sitzt."
    },
    process: {
      title: "So läuft die Rohrreinigung ab",
      steps: [
        { step: 1, title: "Anruf", description: "Sie schildern das Problem kurz." },
        { step: 2, title: "Diagnose", description: "Wir prüfen vor Ort – kostenlos." },
        { step: 3, title: "Festpreis", description: "Sie kennen den Preis, bevor wir starten." },
        { step: 4, title: "Reinigung", description: "Mit Spirale oder Hochdruck." },
        { step: 5, title: "Prüfung", description: "Alles muss frei ablaufen." },
      ]
    },
    faq: [
      {
        question: "Was kostet eine Rohrreinigung?",
        answer: "Einfache Verstopfungen ab 79€. Der genaue Preis wird nach kostenloser Ersteinschätzung vor Ort genannt."
      },
      {
        question: "Wie lange dauert eine Rohrreinigung?",
        answer: "Der Aufwand hängt von der Lage der Blockade und den Arbeitszugängen ab. Nach der Ersteinschätzung lässt er sich konkreter benennen."
      },
      {
        question: "Kann ich die Verstopfung selbst lösen?",
        answer: "Bei einem einzelnen leicht verstopften Ablauf können Sie einen Pümpel versuchen, sofern kein chemischer Reiniger eingefüllt wurde. Bei tieferen Problemen lieber uns anrufen."
      },
    ]
  },

  "dusche-verstopft": {
    slug: "dusche-verstopft",
    heroHeadline: "Dusche verstopft?",
    heroSubheadline: "Den betroffenen Duschablauf prüfen lassen.",
    consequences: {
      title: "Was passiert bei verstopfter Dusche?",
      items: [
        "Wasser steht in der Duschwanne",
        "Schimmelbildung durch stehende Feuchtigkeit",
        "Unangenehme Gerüche im Badezimmer",
        "Dusche wird unbenutzbar",
        "Verstopfung kann sich verschlimmern",
      ],
      urgentWarning: "Stehende Feuchtigkeit fördert Schimmelbildung – das ist ein Gesundheitsrisiko."
    },
    whenSerious: {
      title: "Wann sollten Sie handeln?",
      signs: [
        "Wasser läuft nur langsam ab",
        "Wasser steht bis zu den Knöcheln",
        "Gluckernde Geräusche beim Ablaufen",
        "Geruch aus dem Abfluss",
      ],
      callImmediately: [
        "Wasser läuft gar nicht mehr ab",
        "Wasser drückt aus dem Abfluss zurück",
        "Verstopfung trotz Pümpel",
        "Problem kommt immer wieder",
      ]
    },
    causes: {
      title: "Warum ist die Dusche verstopft?",
      common: [
        { cause: "Haare im Ablauf", solution: "Spirale + Haarsieb empfohlen" },
        { cause: "Seifenreste und Shampoo", solution: "Hochdruck-Spülung" },
        { cause: "Kalkablagerungen", solution: "Mechanische Reinigung" },
        { cause: "Verstopfte Ablaufrinne", solution: "Rinne reinigen" },
        { cause: "Tiefere Verstopfung im Rohr", solution: "Professionelle Rohrreinigung" },
      ]
    },
    diyTips: {
      title: "Das können Sie versuchen",
      canTry: [
        "Haare sichtbar entfernen",
        "Pümpel bei einer leichten Blockade nur einsetzen, wenn kein chemischer Reiniger im Ablauf ist",
        "Ablaufgitter abnehmen und reinigen",
      ],
      dontDo: [
        "KEINE Chemie – schädigt Rohre und Fugen",
        "NICHT mit Draht stochern – kann Rohr beschädigen",
        "NICHT ignorieren – wird nur schlimmer",
      ],
      callWhen: "Wenn Haare entfernen und Pümpel nicht helfen."
    },
    process: {
      title: "So reinigen wir Ihre Dusche",
      steps: [
        { step: 1, title: "Diagnose", description: "Wir prüfen, wo die Verstopfung sitzt." },
        { step: 2, title: "Festpreis", description: "Sie wissen den Preis vor Arbeitsbeginn." },
        { step: 3, title: "Reinigung", description: "Mit Spirale oder Mini-Hochdruck." },
        { step: 4, title: "Test", description: "Wasser muss schnell ablaufen." },
        { step: 5, title: "Tipp", description: "Wir empfehlen ein Haarsieb." },
      ]
    },
    faq: [
      {
        question: "Wie oft sollte ich die Dusche reinigen lassen?",
        answer: "Bei normaler Nutzung reicht eine professionelle Reinigung bei Bedarf. Mit Haarsieb selten nötig."
      },
      {
        question: "Kann ich einen Abflussreiniger benutzen?",
        answer: "Wir raten davon ab. Chemie schädigt Rohre und Umwelt. Besser uns anrufen."
      },
      {
        question: "Was kostet die Duschreinigung?",
        answer: "Der Paketpreis für eine Standard-Reinigung beginnt bei 79 €. Ob diese Leistung für Ihren Ablauf passt, klären wir vor der Beauftragung."
      },
    ]
  },

  "bodenablauf-verstopft": {
    slug: "bodenablauf-verstopft",
    heroHeadline: "Bodenablauf verstopft?",
    heroSubheadline: "Keller, Garage, Bad – wir machen den Ablauf frei.",
    consequences: {
      title: "Was passiert bei verstopftem Bodenablauf?",
      items: [
        "Wasser sammelt sich auf dem Boden",
        "Bei Regen: Überschwemmungsgefahr im Keller",
        "Rückstau aus der Kanalisation möglich",
        "Schimmel durch stehende Feuchtigkeit",
        "Schäden an Bodenbelag und Wänden",
      ],
      urgentWarning: "Ein verstopfter Bodenablauf im Keller kann bei Starkregen zu Überschwemmung führen!"
    },
    whenSerious: {
      title: "Warnsignale erkennen",
      signs: [
        "Wasser steht um den Bodenablauf",
        "Abfluss gurgelt oder blubbert",
        "Unangenehmer Geruch im Raum",
        "Wasser läuft langsam ab",
      ],
      callImmediately: [
        "Wasser drückt aus dem Bodenablauf",
        "Abwassergeruch im Keller",
        "Mehrere Bodenabläufe betroffen",
        "Starkregen und kein Ablauf",
      ]
    },
    causes: {
      title: "Typische Ursachen",
      common: [
        { cause: "Laub und Schmutz", solution: "Reinigung + Gitter" },
        { cause: "Haare (im Bad)", solution: "Spiralreinigung" },
        { cause: "Sedimente und Sand", solution: "Hochdruck-Spülung" },
        { cause: "Fett (in Küchen)", solution: "Fettlöser + Spülung" },
        { cause: "Defekter Geruchsverschluss", solution: "Austausch des Siphons" },
      ]
    },
    diyTips: {
      title: "Erste Hilfe",
      canTry: [
        "Ablaufgitter entfernen und reinigen",
        "Sichtbaren Schmutz entfernen",
        "Bei stehendem Wasser keinen weiteren Zulauf verursachen",
        "Siphon (falls zugänglich) prüfen",
      ],
      dontDo: [
        "NICHT in den Kanal einsteigen – Lebensgefahr!",
        "KEINE Chemie in den Bodenablauf",
        "NICHT ignorieren – kann schlimmer werden",
      ],
      callWhen: "Wenn Reinigen des Gitters nicht hilft oder Wasser zurückdrückt."
    },
    process: {
      title: "So reinigen wir Bodenabläufe",
      steps: [
        { step: 1, title: "Diagnose", description: "Wir prüfen Ablauf und Anbindung." },
        { step: 2, title: "Festpreis", description: "Sie erfahren den Preis vor der Arbeit." },
        { step: 3, title: "Reinigung", description: "Spirale oder Hochdruck je nach Bedarf." },
        { step: 4, title: "Siphon", description: "Geruchsverschluss prüfen und reinigen." },
        { step: 5, title: "Test", description: "Wassertest – muss schnell ablaufen." },
      ]
    },
    faq: [
      {
        question: "Warum stinkt der Bodenablauf?",
        answer: "Meist ist der Siphon ausgetrocknet oder verstopft. Regelmäßig Wasser nachgießen hilft."
      },
      {
        question: "Braucht der Keller einen Rückstauschutz?",
        answer: "In überschwemmungsgefährdeten Gebieten ja. Wir beraten Sie gerne."
      },
      {
        question: "Reinigen Sie auch in Tiefgaragen?",
        answer: "Beschreiben Sie, ob der Bodenablauf im Keller, Bad, Gewerbe oder in der Garage liegt. Wir klären das geeignete Vorgehen anhand von Aufbau und Nutzung."
      },
    ]
  },

  "waschbecken-verstopft": {
    slug: "waschbecken-verstopft",
    heroHeadline: "Waschbecken verstopft?",
    heroSubheadline: "Den betroffenen Ablauf prüfen lassen.",
    consequences: {
      title: "Was passiert bei verstopftem Waschbecken?",
      items: [
        "Wasser staut sich beim Händewaschen",
        "Unangenehmer Geruch aus dem Abfluss",
        "Nutzung des Waschbeckens eingeschränkt",
        "Bakterien vermehren sich im stehenden Wasser",
        "Verstopfung kann tiefer wandern",
      ],
      urgentWarning: "Wiederkehrende Probleme oder mehrere betroffene Anschlüsse können auf eine tiefer liegende Ursache hindeuten."
    },
    whenSerious: {
      title: "Wann brauchen Sie Hilfe?",
      signs: [
        "Wasser läuft nur noch sehr langsam ab",
        "Blubbergeräusche beim Ablaufen",
        "Schlechter Geruch trotz Reinigung",
        "Wasser steigt bei Nutzung des Waschbeckens",
      ],
      callImmediately: [
        "Wasser läuft gar nicht mehr ab",
        "Siphon-Reinigung hat nicht geholfen",
        "Problem kommt nach kurzer Zeit wieder",
        "Mehrere Abflüsse betroffen",
      ]
    },
    causes: {
      title: "Häufige Ursachen",
      common: [
        { cause: "Haare – besonders im Bad", solution: "Spiralreinigung" },
        { cause: "Seife und Zahnpasta", solution: "Heißwasser-Spülung" },
        { cause: "Verstopfter Siphon", solution: "Siphon reinigen/austauschen" },
        { cause: "Ablagerungen im Rohr", solution: "Professionelle Reinigung" },
        { cause: "Zu kleines Fallrohr (Altbau)", solution: "Regelmäßige Wartung" },
      ]
    },
    diyTips: {
      title: "Das können Sie selbst versuchen",
      canTry: [
        "Prüfen, ob benachbarte Abläufe ebenfalls betroffen sind",
        "Pümpel bei einer leichten Blockade nur einsetzen, wenn kein chemischer Reiniger im Ablauf ist",
        "Haarsieb installieren",
      ],
      dontDo: [
        "KEINE chemischen Reiniger",
        "KEIN kochendes Wasser bei Kunststoffrohren",
        "NICHT mit Draht stochern",
      ],
      callWhen: "Wenn Siphon-Reinigung und Pümpel nicht helfen."
    },
    process: {
      title: "So reinigen wir Ihr Waschbecken",
      steps: [
        { step: 1, title: "Diagnose", description: "Siphon oder tiefere Verstopfung?" },
        { step: 2, title: "Festpreis", description: "Sie wissen den Preis vor der Arbeit." },
        { step: 3, title: "Reinigung", description: "Spirale oder Hochdruck je nach Lage." },
        { step: 4, title: "Siphon", description: "Bei Bedarf Siphon reinigen oder tauschen." },
        { step: 5, title: "Test", description: "Wasser muss schnell ablaufen." },
      ]
    },
    faq: [
      {
        question: "Kann ich den Siphon selbst reinigen?",
        answer: "Bei Rückstau oder bereits eingefülltem Rohrreiniger lassen Sie angeschlossene Bauteile geschlossen. Beschreiben Sie die zugängliche Stelle und ob Wasser austritt."
      },
      {
        question: "Warum riecht es aus dem Waschbecken?",
        answer: "Meist Ablagerungen im Siphon oder Rohr. Regelmäßig heißes Wasser durchlaufen lassen hilft vorbeugen."
      },
      {
        question: "Was kostet die Reinigung?",
        answer: "Der Paketpreis für eine Standard-Reinigung beginnt bei 79 €. Ob diese Leistung für Ihren Ablauf passt, klären wir vor der Beauftragung."
      },
    ]
  },
};

// Helper function to get enhanced content
export function getEnhancedServiceContent(slug: string): EnhancedServiceContent | null {
  return enhancedServiceContent[slug] || null;
}

// Get all slugs that have enhanced content
export function getEnhancedServiceSlugs(): string[] {
  return Object.keys(enhancedServiceContent);
}
