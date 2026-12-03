export const cameraReportPriceFrom = 149;

export const travelFeeText =
  "Bevor Sie einen Besuch vereinbaren, klären wir mit Ihnen, welche Kosten für den Termin an Ihrer Adresse anfallen.";

export const declinedCleaningText =
  "Nach der Ersteinschätzung entscheiden Sie über die Reinigung. Für den Besuch gelten die vor der Terminbestätigung vereinbarten Konditionen.";

export const assessmentPricingText =
  `Die erste Einschätzung vor Ort ist kostenlos. ${travelFeeText} Eine gesondert beauftragte Kamerabefahrung mit schriftlichem Befundbericht kostet ab ${cameraReportPriceFrom} €.`;

export const emergencyPricing = {
  evening: { time: "18–22 Uhr", surcharge: 20 },
  night: { time: "22–6 Uhr", surcharge: 40 },
  weekend: { time: "Wochenende/Feiertag", surcharge: 30 },
} as const;

export const emergencySurchargeText =
  `Für Einsätze am Abend (${emergencyPricing.evening.time}) beträgt der Zuschlag ${emergencyPricing.evening.surcharge} €, in der Nacht (${emergencyPricing.night.time}) ${emergencyPricing.night.surcharge} €, am Wochenende oder Feiertag ${emergencyPricing.weekend.surcharge} €. Treffen Zeiträume zusammen, bestätigen wir vor der Terminvereinbarung den für Ihren Besuch geltenden Gesamtzuschlag.`;

export const consumerPriceText =
  "Alle Preise für Verbraucher enthalten 19 % MwSt. Die mit „ab“ angegebenen Beträge sind Einstiegspreise.";
