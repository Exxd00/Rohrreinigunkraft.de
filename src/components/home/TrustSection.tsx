import Link from "next/link";
import { ClipboardList, MapPin, MessageSquare } from "lucide-react";

const enquiryLinks = [
  {
    icon: ClipboardList,
    title: "Was kostet die Reinigung?",
    text: "Vergleichen Sie Leistungen und sehen Sie, welche Arbeiten im jeweiligen Preis enthalten sind.",
    href: "/preise",
    action: "Preise ansehen",
  },
  {
    icon: MapPin,
    title: "Liegt Ihr Ort im Einsatzgebiet?",
    text: "Suchen Sie nach Ihrem Ort oder Ihrer Postleitzahl. Einen konkreten Termin klären wir anhand Ihrer Adresse.",
    href: "/staedte",
    action: "Einsatzgebiet prüfen",
  },
  {
    icon: MessageSquare,
    title: "Welcher Ablauf ist betroffen?",
    text: "Beschreiben Sie, wo sich das Wasser staut. Über das Formular können Sie einen Rückruf anfragen.",
    href: "/kontakt",
    action: "Rückruf anfragen",
  },
];

export default function TrustSection() {
  return (
    <section className="bg-white py-16 dark:bg-gray-900 md:py-24">
      <div className="container mx-auto max-w-6xl px-4">
        <h2 className="mb-8 text-center text-3xl font-bold text-gray-900 dark:text-white md:text-4xl">
          Vor der Beauftragung
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          {enquiryLinks.map(({ icon: Icon, title, text, href, action }) => (
            <article key={href} className="rounded-2xl border border-gray-200 p-6 dark:border-gray-700">
              <Icon className="mb-3 h-6 w-6 text-primary" />
              <h3 className="mb-2 text-lg font-bold text-gray-900 dark:text-white">{title}</h3>
              <p className="mb-4 text-gray-600 dark:text-gray-300">{text}</p>
              <Link href={href} className="font-semibold text-primary underline underline-offset-4">{action}</Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
