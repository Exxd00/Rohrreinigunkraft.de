"use client";

import { cameraReportPriceFrom } from "@/data/assessment-pricing";

import {
  Eye,
  Euro,
  Shield,
  FileCheck,
  ThumbsUp,
  Camera
} from "lucide-react";

const differentiators = [
  {
    icon: Euro,
    title: "Was kostet die vereinbarte Arbeit?",
    description: "Vor Arbeitsbeginn erfahren Sie, welche Leistung angeboten wird und welchen Gesamtpreis Sie dafür zahlen.",
    color: "emerald"
  },
  {
    icon: Eye,
    title: "Wo sitzt die Verstopfung?",
    description: "Ob nur ein Ablauf oder mehrere Anschlüsse betroffen sind, hilft bei der Eingrenzung. Eine Kamerauntersuchung besprechen wir bei Bedarf gesondert.",
    color: "primary"
  },
  {
    icon: FileCheck,
    title: "Was umfasst die Ersteinschätzung?",
    description: "Die erste Einschätzung vor Ort ist kostenlos. Vor einer Terminbestätigung besprechen wir die Konditionen des Besuchs.",
    color: "amber"
  },
  {
    icon: Shield,
    title: "Wer gibt die Arbeit frei?",
    description: "Sie entscheiden, ob Sie das Angebot annehmen. Weitere Arbeiten werden gesondert abgestimmt.",
    color: "blue"
  },
  {
    icon: Camera,
    title: "Wann gibt es einen Befundbericht?",
    description: `Eine gesondert beauftragte Kamerabefahrung mit schriftlichem Befundbericht kostet ab ${cameraReportPriceFrom} €.`,
    color: "purple"
  },
  {
    icon: ThumbsUp,
    title: "Was tun bei einem erneuten Rückstau?",
    description: "Nennen Sie beim Anruf das Einsatzdatum und den betroffenen Ablauf. So lässt sich Ihre Rückfrage dem ursprünglichen Auftrag zuordnen.",
    color: "rose"
  },
];

const colorClasses = {
  emerald: {
    bg: "bg-emerald-50 dark:bg-emerald-900/20",
    icon: "bg-emerald-100 dark:bg-emerald-900/40",
    iconColor: "text-emerald-600 dark:text-emerald-400"
  },
  primary: {
    bg: "bg-primary/5 dark:bg-primary/10",
    icon: "bg-primary/20 dark:bg-primary/30",
    iconColor: "text-primary"
  },
  amber: {
    bg: "bg-amber-50 dark:bg-amber-900/20",
    icon: "bg-amber-100 dark:bg-amber-900/40",
    iconColor: "text-amber-600 dark:text-amber-400"
  },
  blue: {
    bg: "bg-blue-50 dark:bg-blue-900/20",
    icon: "bg-blue-100 dark:bg-blue-900/40",
    iconColor: "text-blue-600 dark:text-blue-400"
  },
  purple: {
    bg: "bg-purple-50 dark:bg-purple-900/20",
    icon: "bg-purple-100 dark:bg-purple-900/40",
    iconColor: "text-purple-600 dark:text-purple-400"
  },
  rose: {
    bg: "bg-rose-50 dark:bg-rose-900/20",
    icon: "bg-rose-100 dark:bg-rose-900/40",
    iconColor: "text-rose-600 dark:text-rose-400"
  },
};

export default function WhyUs() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-gray-50 to-white dark:from-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Fragen vor und nach der Rohrreinigung
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {differentiators.map((item, index) => {
            const Icon = item.icon;
            const colors = colorClasses[item.color as keyof typeof colorClasses];
            return (
              <div
                key={item.title}
                className={`group relative ${colors.bg} rounded-2xl p-6 border border-gray-100 dark:border-gray-700 hover:shadow-lg transition-all duration-300`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Icon */}
                <div className={`w-12 h-12 ${colors.icon} rounded-xl flex items-center justify-center mb-4`}>
                  <Icon className={`w-6 h-6 ${colors.iconColor}`} />
                </div>

                {/* Content */}
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm">
                  {item.description}
                </p>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
