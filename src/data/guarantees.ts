/** Kundeninformationen für die drei Abschnitte der Preisseite. */
export const guaranteesBefore = [
  { id: "termin", name: "Termin abstimmen", shortDescription: "Sie erfahren vor der Bestätigung, welche Kosten für den Besuch anfallen." },
  { id: "einschaetzung", name: "Ersteinschätzung", shortDescription: "Die erste Einschätzung vor Ort ist kostenlos. Technische Prüfungen beauftragen Sie gesondert." },
  { id: "festpreis", name: "Preis vor Arbeitsbeginn", shortDescription: "Wir beschreiben die Arbeiten und nennen Ihnen den Preis. Sie entscheiden über den Auftrag." },
];

export const guaranteesDuring = [
  { id: "vorgehen", name: "Vorgehen erklären", shortDescription: "Wir stimmen das Verfahren auf den zugänglichen Leitungsabschnitt ab." },
  { id: "zusatzarbeit", name: "Mehrarbeit abstimmen", shortDescription: "Ergibt sich zusätzlicher Bedarf, besprechen wir Leistung und Mehrpreis vor der Ausführung." },
];

export const guaranteesAfter = [
  { id: "ergebnis", name: "Ergebnis besprechen", shortDescription: "Sie erfahren, welcher Abschnitt bearbeitet wurde und ob noch Fragen offen sind." },
  { id: "dokumentation", name: "Bericht nach Auftrag", shortDescription: "Den schriftlichen Befund erhalten Sie bei einer entsprechend beauftragten Kamerabefahrung." },
  { id: "rueckfrage", name: "Rückfragen zum Einsatz", shortDescription: "Nennen Sie uns Auftragsdatum und Einsatzadresse. Ihre gesetzlichen Mängelrechte bleiben unberührt." },
];

export const guaranteeSummary = {
  before: { title: "Vor dem Termin", subtitle: "Auftrag und Kosten" },
  during: { title: "Während der Arbeit", subtitle: "Verfahren und Umfang" },
  after: { title: "Nach dem Einsatz", subtitle: "Ergebnis und Rückfragen" },
};
