"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Send,
  Phone,
  Clock,
  Loader2,
  CheckCircle,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { company } from "@/data/company";
import { getMeasurementChoice } from "@/lib/gclid";
import {
  trackPhoneClick,
  trackCTAClick,
  getCompleteTrackingData,
} from "@/lib/tracking";

interface FormData {
  name: string;
  phone: string;
  city: string;
  service: string;
  message: string;
}

export default function ContactForm() {
  const router = useRouter();
  const [formData, setFormData] = useState<FormData>({
    name: "",
    phone: "",
    city: "",
    service: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [received, setReceived] = useState(false);
  const [website, setWebsite] = useState("");
  const pendingEventId = useRef<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setIsSubmitting(true);

    const measurementConsent = getMeasurementChoice() === "accepted-v2";
    const eventId = pendingEventId.current || crypto.randomUUID();
    pendingEventId.current = eventId;

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        referrerPolicy: "no-referrer",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          email: "",
          eventId,
          website,
          measurementConsent,
          ...(measurementConsent ? getCompleteTrackingData() : {}),
          requestType: "contact",
        }),
      });

      const result = await response.json();

      if (response.ok && result.recorded === true) {
        pendingEventId.current = null;
        try {
          sessionStorage.setItem("form_submitted", "true");
          if (measurementConsent && getMeasurementChoice() === "accepted-v2") {
            sessionStorage.setItem("kraft_form_event_id", eventId);
          } else {
            sessionStorage.removeItem("kraft_form_event_id");
          }
          router.push("/thank-you");
        } catch {
          setReceived(true);
        }
      } else {
        console.error("Form submission failed:", result);
        const errorMsg = result.details || result.error || "Unbekannter Fehler";
        alert(
          `Fehler: ${errorMsg}\n\nBitte rufen Sie uns direkt an: ${company.contact.phoneDisplay}`,
        );
      }
    } catch (error) {
      console.error("Form submission error:", error);
      alert(
        `Verbindungsfehler. Bitte rufen Sie uns an: ${company.contact.phoneDisplay}`,
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePhoneClick = () => {
    trackPhoneClick("contact_form");
  };

  const services = [
    "Toilette verstopft",
    "Rohrreinigung",
    "Kanalreinigung",
    "Abflussreinigung",
    "Notdienst",
    "Dusche verstopft",
    "Waschbecken verstopft",
    "Kamera-Inspektion",
    "Sonstiges",
  ];

  return (
    <section
      id="kontakt"
      className="py-6 md:py-16 bg-gray-50 dark:bg-gray-800/50"
    >
      <div className="container mx-auto px-2 md:px-4">
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-3 lg:gap-8">
            {/* Form */}
            <div className="bg-white dark:bg-gray-900 rounded-lg md:rounded-2xl p-4 md:p-6 shadow-xl border border-gray-100 dark:border-gray-700">
              {/* Urgency Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3 md:mb-4">
                <div className="flex items-center gap-1.5 md:gap-2">
                  <span className="relative flex h-2 w-2 md:h-3 md:w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary/75 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 md:h-3 md:w-3 bg-primary"></span>
                  </span>
                  <span className="text-xs md:text-sm font-medium text-primary dark:text-[#3AB0FF]">
                    Verfügbarkeit telefonisch klären
                  </span>
                </div>
                <div className="text-xs md:text-sm text-gray-500 dark:text-gray-400">
                  Nürnberg & Umgebung
                </div>
              </div>

              <h2 className="text-lg md:text-2xl font-bold text-gray-900 dark:text-white mb-1">
                Kostenlose Anfrage
              </h2>
              <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 mb-4 flex items-center gap-2">
                <Zap className="w-4 h-4 text-primary" />
                <span>Rückruf anfordern – bei akutem Rückstau bitte anrufen</span>
              </p>

              <form onSubmit={handleSubmit} className="space-y-3 md:space-y-4">
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(event) => setWebsite(event.target.value)}
                  />
                </div>
                {/* Service Selection */}
                <div className="space-y-1">
                  <Label
                    htmlFor="service"
                    className="text-sm md:text-base font-medium"
                  >
                    Was ist das Problem? *
                  </Label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    className="w-full h-11 md:h-12 px-3 md:px-4 rounded-lg md:rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-sm md:text-base"
                  >
                    <option value="">Bitte wählen...</option>
                    {services.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Name Field */}
                <div className="space-y-1">
                  <Label
                    htmlFor="name"
                    className="text-sm md:text-base font-medium"
                  >
                    Name *
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Ihr Name"
                    required
                    className="h-11 md:h-12 rounded-lg md:rounded-xl text-sm md:text-base"
                  />
                </div>

                {/* Phone & City - Grid */}
                <div className="grid grid-cols-2 gap-2 md:gap-3">
                  <div className="space-y-1">
                    <Label
                      htmlFor="phone"
                      className="text-sm md:text-base font-medium"
                    >
                      Telefon *
                    </Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="0176..."
                      required
                      className="h-11 md:h-12 rounded-lg md:rounded-xl text-sm md:text-base"
                    />
                  </div>
                  <div className="space-y-1">
                    <Label
                      htmlFor="city"
                      className="text-sm md:text-base font-medium"
                    >
                      Ort *
                    </Label>
                    <Input
                      id="city"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      placeholder="z.B. Nürnberg"
                      required
                      className="h-11 md:h-12 rounded-lg md:rounded-xl text-sm md:text-base"
                    />
                  </div>
                </div>

                {/* Problem Description */}
                <div className="space-y-1">
                  <Label
                    htmlFor="message"
                    className="text-sm md:text-base font-medium"
                  >
                    Beschreibung{" "}
                    <span className="text-gray-400 text-xs md:text-sm">
                      (optional)
                    </span>
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Beschreiben Sie kurz das Problem..."
                    rows={2}
                    className="resize-none rounded-lg md:rounded-xl text-sm md:text-base min-h-[60px] md:min-h-[70px]"
                  />
                </div>

                <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                  Mit dieser Anfrage erteilen Sie noch keinen kostenpflichtigen Auftrag.
                  Wie wir Ihre Angaben zur Bearbeitung nutzen, erfahren Sie in der{" "}
                  <Link href="/datenschutz" className="text-primary underline">Datenschutzerklärung</Link>.
                </p>

                <Button
                  type="submit"
                  disabled={isSubmitting || received}
                  className="w-full h-12 md:h-14 gradient-primary text-white text-base md:text-lg font-semibold rounded-lg md:rounded-xl btn-shimmer disabled:opacity-50"
                  onClick={() =>
                    trackCTAClick("contact_form_submit", "contact_form")
                  }
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Wird gesendet...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <Send className="w-4 h-4 md:w-5 md:h-5" />
                      {received ? "Anfrage erhalten" : "Kostenlos anfragen"}
                    </span>
                  )}
                </Button>
              </form>
            </div>

            {/* Right Side - Contact Info & Pricing */}
            <div className="space-y-3 md:space-y-4">
              {/* Emergency Call Box */}
              <div className="bg-gradient-to-br from-primary to-accent rounded-lg md:rounded-2xl p-4 md:p-5 text-white">
                <div className="flex items-center gap-2 mb-2 md:mb-3">
                  <Clock className="w-5 h-5" />
                  <span className="text-base md:text-lg font-bold">
                    Ankunftszeit telefonisch klären
                  </span>
                </div>
                <a
                  href={`tel:${company.contact.phone}`}
                  onClick={handlePhoneClick}
                  className="flex items-center gap-3 p-3 bg-white/10 backdrop-blur rounded-lg md:rounded-xl hover:bg-white/20 transition-colors mb-2 md:mb-3"
                >
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-white/20 rounded-lg flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 md:w-6 md:h-6" />
                  </div>
                  <div>
                    <p className="text-xs md:text-sm opacity-80">
                      Jetzt anrufen
                    </p>
                    <p className="text-lg md:text-xl font-bold">
                      {company.contact.phoneDisplay}
                    </p>
                  </div>
                </a>
                <p className="text-xs md:text-sm opacity-80 text-center">
                  Verfügbarkeit und Termin telefonisch klären
                </p>
              </div>

              {/* Pricing Hints */}
              <div className="bg-white dark:bg-gray-900 rounded-lg md:rounded-xl p-3 md:p-4 border border-gray-100 dark:border-gray-700">
                <h4 className="font-bold text-gray-900 dark:text-white mb-2 md:mb-3 flex items-center gap-2 text-sm md:text-base">
                  <CheckCircle className="w-4 h-4 md:w-5 md:h-5 text-primary" />
                  Preis und Ablauf
                </h4>

                {/* Trust Messages */}
                <div className="space-y-2 mb-3">
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                    <CheckCircle className="w-4 h-4 text-primary shrink-0" />
                    <span>
                      Ersteinschätzung vor Ort{" "}
                      <strong className="text-primary">kostenlos</strong>
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                    <CheckCircle className="w-4 h-4 text-primary shrink-0" />
                    <span>Kein Arbeitsbeginn ohne Ihre Zustimmung</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                    <CheckCircle className="w-4 h-4 text-primary shrink-0" />
                    <span>
                      Festpreis <strong>vor</strong> Arbeitsbeginn
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-2 md:p-3 text-center">
                    <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400">
                      Rohrreinigung
                    </p>
                    <p className="font-bold text-gray-900 dark:text-white text-base md:text-lg">
                      ab {company.pricing.services.rohrreinigung.from} €
                    </p>
                  </div>
                  <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-2 md:p-3 text-center">
                    <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400">
                      Toilette
                    </p>
                    <p className="font-bold text-gray-900 dark:text-white text-base md:text-lg">
                      ab {company.pricing.services.toiletteVerstopft.from} €
                    </p>
                  </div>
                </div>
                <p className="mt-2 text-center text-xs text-gray-500 dark:text-gray-400">
                  Einstiegspreise inkl. 19 % MwSt.
                </p>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
