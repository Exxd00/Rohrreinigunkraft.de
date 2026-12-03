import type { Metadata } from "next";
import Link from "next/link";
import VideoShowcase from "@/components/home/VideoShowcase";
import { company } from "@/data/company";

export const metadata: Metadata = {
  alternates: { canonical: "https://rohrreinigung-kraft.de/datenschutz" },
  title: "Datenschutz | Rohrreinigung Kraft",
  description: "Wie Ihre Kontaktanfrage verarbeitet wird und welche Datennutzung Sie selbst steuern können.",
};

export default function DatenschutzPage() {
  const sections = [
    {
      title: "Wer ist verantwortlich?",
      body: <address className="not-italic">
        {company.legal.inhaber}, {company.name}<br />
        {company.address.street}, {company.address.zip} {company.address.city}<br />
        Telefon {company.contact.phoneDisplay}<br />
        <a href={`mailto:${company.contact.email}`}>{company.contact.email}</a>
      </address>,
    },
    {
      title: "Aufruf der Website",
      body: <p>Vercel liefert die Website aus. Beim Abruf verarbeitet der Hostingdienst technische Daten wie
        Ihre IP-Adresse, den Zeitpunkt, die angeforderte Adresse und Browserinformationen. Dies dient der
        Auslieferung, Fehleranalyse und Sicherheit nach Art. 6 Abs. 1 Buchst. f DSGVO. Maßgeblich für
        die Speicherdauer von Protokollen ist, wie lange sie zur Fehler- und Missbrauchserkennung sowie
        gegebenenfalls zur Aufklärung eines konkreten Vorfalls erforderlich sind.</p>,
    },
    {
      title: "Ihre Anfrage und der Rückruf",
      body: <>
        <p>Für einen Rückruf benötigen wir Ihren Namen, Ihre Telefonnummer, den Ort und die gewünschte Leistung.
          Eine Beschreibung ist freiwillig. Fragen per Telefon oder E-Mail bearbeiten wir mit den von Ihnen
          mitgeteilten Daten. Bei einer Anfrage zu einem möglichen Auftrag ist die Rechtsgrundlage
          Art. 6 Abs. 1 Buchst. b DSGVO. Sonstige Anfragen beantworten wir auf Grundlage unseres
          berechtigten Interesses an der geschäftlichen Kommunikation nach Art. 6 Abs. 1 Buchst. f DSGVO.</p>
        <p>Formularanfragen werden mit einer Vorgangskennung in Google Sheets gespeichert. Für den
          E-Mail-Versand der internen Benachrichtigung mit den Angaben zur Anfrage nutzen wir Resend
          (Plus Five Five, Inc.). Die Vorgangskennung verhindert doppelte Einträge bei wiederholter
          Übermittlung. Die Bestätigung im Browser nutzt vorübergehend den Sitzungsspeicher.
          Die Anfrage funktioniert auch bei abgelehnter Erfolgsmessung.</p>
        <p>Für die Aufbewahrung ist maßgeblich, wie lange die Bearbeitung, ein anschließender Auftrag
          oder die Geltendmachung oder Abwehr von Ansprüchen die Unterlagen erfordert. Geschäfts- oder
          steuerrechtliche Aufbewahrungspflichten können eine längere Aufbewahrung verlangen
          (Art. 6 Abs. 1 Buchst. c DSGVO).</p>
      </>,
    },
    {
      title: "Freiwillige Erfolgsmessung mit Google Analytics und Google Ads",
      body: <>
        <p>Wenn Sie der Messung zustimmen, laden wir den Google-Tag für Google Analytics. Er erfasst
          Seitenaufrufe und Interaktionen. Wir unterscheiden einen Klick auf eine Telefonnummer,
          die Bestätigung einer Anrufabsicht und eine erfolgreich übermittelte Formularanfrage.
          Ein Klick auf eine Telefonnummer zeigt uns nicht, ob ein Gespräch zustande gekommen ist.</p>
        <p>Zur Zuordnung von Anfragen zu Kampagnen verarbeiten wir, soweit vorhanden, die
          Anzeigen-Klickkennung (GCLID, GBRAID oder WBRAID), Kampagnen- und Suchwortparameter,
          Einstiegsseite, aktuelle Seite und Verweisquelle. Registrierte Telefonklicks sowie die
          Zuordnung von Formularanfragen werden in Google Sheets erfasst. Die Ereignismessung mit Google
          Analytics dient der Auswertung unserer Google-Ads-Kampagnen. Name, Telefonnummer
          und Nachricht aus dem Formular werden dafür nicht als Analyse-Ereignis an Google Analytics übermittelt.</p>
        <p>Die Messung verwendet Cookies sowie lokalen und sitzungsbezogenen Browserspeicher. Eigene
          Kampagnendaten werden für höchstens 90 Tage zur Zuordnung genutzt. Rechtsgrundlagen sind
          Ihre Einwilligung nach § 25 Abs. 1 TDDDG und Art. 6 Abs. 1 Buchst. a DSGVO.
          Unter „Datenschutz-Einstellungen ändern“ im Seitenfuß können Sie die Auswahl jederzeit
          ändern. Mit dem Widerruf endet die Messung für diesen Browser. Die Rechtmäßigkeit der
          Verarbeitung bis zum Widerruf bleibt unberührt.</p>
      </>,
    },
    {
      title: "Notwendige Einstellungen und externe Medien",
      body: <>
        <p>Ihre Datenschutzauswahl und die gewählte Darstellung werden für die weitere Nutzung
          dieses Browsers gespeichert. Für technisch erforderliche Speicherzugriffe gilt § 25 Abs. 2
          Nr. 2 TDDDG. Sie können diese Einstellungen auch über den Browser löschen.</p>
        <p>Die Videovorschauen und die direkt eingebundenen Firmenaufnahmen werden vom Webserver ausgeliefert.
          Erst wenn Sie einen YouTube-Player oder eine Google-Karte ausdrücklich laden, verbindet sich
          Ihr Browser für diesen Inhalt mit Google. Dabei erhält Google unter anderem Ihre IP-Adresse
          und technische Browserdaten und kann auf Informationen im Endgerät zugreifen. Rechtsgrundlage
          für das freiwillige Laden ist Ihre Einwilligung (Art. 6 Abs. 1 Buchst. a DSGVO, für den
          optionalen Zugriff auf das Endgerät § 25 Abs. 1 TDDDG). Sie können den geladenen Inhalt
          wieder schließen. Externe Links, etwa zu Google Maps, führen beim Anklicken zum jeweiligen Anbieter.</p>
      </>,
    },
    {
      title: "Dienstleister und internationale Übermittlungen",
      body: <p>Vercel, Google und Resend können Daten auch in den USA verarbeiten. Für zertifizierte
        US-Empfänger kann der Angemessenheitsbeschluss zum EU-US Data Privacy Framework gelten.
        Je nach Dienst und Empfänger sehen die Anbieter auch EU-Standardvertragsklauseln vor.
        Informationen zu den jeweiligen Garantien erhalten Sie unter unserer Kontaktadresse sowie
        in den <a href="https://vercel.com/legal/dpa">Datenschutzbedingungen von Vercel</a>,
        den <a href="https://policies.google.com/privacy/frameworks?hl=de">Übermittlungshinweisen von Google</a>
        {" "}und den <a href="https://resend.com/legal/dpa">Datenschutzbedingungen von Resend</a>.</p>,
    },
    {
      title: "Auskunft, Widerspruch und Beschwerde",
      body: <p>Sie können sich für Auskunft, Berichtigung, Löschung, Einschränkung oder
        Datenübertragbarkeit an uns wenden. Bei einer Verarbeitung aufgrund berechtigter Interessen
        können Sie aus Gründen, die sich aus Ihrer besonderen Situation ergeben, Widerspruch einlegen
        (Art. 21 DSGVO). Außerdem können Sie sich bei einer Datenschutzaufsichtsbehörde beschweren,
        zum Beispiel beim <a href="https://www.lda.bayern.de/de/beschwerde.html">Bayerischen Landesamt für Datenschutzaufsicht</a>.</p>,
    },
  ];

  return (
    <>
      <section className="pt-28 pb-12 bg-gradient-to-b from-slate-50 to-white dark:from-gray-900 dark:to-gray-800">
        <div className="container mx-auto max-w-4xl px-4">
          <h1 className="mb-4 text-3xl font-bold md:text-4xl">Datenschutzerklärung</h1>
          <a href="#legal-content" className="inline-flex min-h-11 items-center text-primary underline">Direkt zu den Datenschutzhinweisen</a>
        </div>
      </section>
      <VideoShowcase />
      <section id="legal-content" className="scroll-mt-24 py-12">
        <div className="container mx-auto max-w-4xl space-y-6 px-4">
          {sections.map(({ title, body }) => (
            <section key={title} className="rounded-2xl border border-gray-200 p-6 dark:border-gray-700">
              <h2 className="mb-3 text-xl font-bold">{title}</h2>
              <div className="space-y-3 leading-relaxed [&_a]:text-primary [&_a]:underline">{body}</div>
            </section>
          ))}
          <p>Stand 3. Dezember 2026 · <Link href="/impressum" className="text-primary underline">Impressum</Link></p>
        </div>
      </section>
    </>
  );
}
