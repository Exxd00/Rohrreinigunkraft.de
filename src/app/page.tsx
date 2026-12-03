import type { Metadata } from "next";
import { serviceAreaSchema } from "@/data/service-area";
import ServiceAreaSummary from "@/components/home/ServiceAreaSummary";
import HeroSection from "@/components/home/HeroSection";
import ProblemProcess from "@/components/home/ProblemProcess";
import PricingPreview from "@/components/home/PricingPreview";
import TrustSection from "@/components/home/TrustSection";
import ContactForm from "@/components/home/ContactForm";
import HowItWorks from "@/components/home/HowItWorks";
import WhyUs from "@/components/home/WhyUs";
import AboutUs from "@/components/home/AboutUs";
import Testimonials from "@/components/home/Testimonials";
import VideoShowcase from "@/components/home/VideoShowcase";
import Gallery from "@/components/home/Gallery";
import CTASection from "@/components/home/CTASection";
import EmergencyGuide from "@/components/home/EmergencyGuide";
import { company } from "@/data/company";

export const metadata: Metadata = { alternates: { canonical: "https://rohrreinigung-kraft.de/" } };

// JSON-LD Schema for Local SEO - Optimized for Mittelfranken
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Plumber",
  "@id": "https://rohrreinigung-kraft.de/#organization",
  name: company.name,
  alternateName: "Rohrreinigung Kraft Nürnberg",
  description: company.seo.defaultDescription,
  url: "https://rohrreinigung-kraft.de",
  logo: "https://rohrreinigung-kraft.de/logo.png",
  image: [
    "https://rohrreinigung-kraft.de/work/kamerabefahrung.jpg",
    "https://rohrreinigung-kraft.de/logo.png"
  ],
  telephone: company.contact.phone,
  email: company.contact.email,

  address: {
    "@type": "PostalAddress",
    streetAddress: company.address.street,
    addressLocality: company.address.city,
    postalCode: company.address.zip,
    addressRegion: company.address.region,
    addressCountry: "DE",
  },

  areaServed: serviceAreaSchema,

  currenciesAccepted: "EUR",
  contactPoint: {
    "@type": "ContactPoint",
    telephone: company.contact.phone,
    contactType: "customer service",
    areaServed: serviceAreaSchema,
  },
  sameAs: [company.googleReviewsUrl, company.socialLinks.gelbeSeiten],

  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Rohrreinigung Dienstleistungen",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Rohrreinigung",
          description: "Reinigung verstopfter Rohrleitungen",
          url: "https://rohrreinigung-kraft.de/service/rohrreinigung"
        },
        priceSpecification: {
          "@type": "PriceSpecification",
          priceCurrency: "EUR",
          valueAddedTaxIncluded: true,
          minPrice: company.pricing.services.rohrreinigung.from
        }
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Kanalreinigung",
          description: "Komplette Reinigung von Kanalsystemen mit Hochdruck-Spültechnik",
          url: "https://rohrreinigung-kraft.de/service/kanalreinigung"
        },
        priceSpecification: {
          "@type": "PriceSpecification",
          priceCurrency: "EUR",
          valueAddedTaxIncluded: true,
          minPrice: company.pricing.services.kanalreinigung.from
        }
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Toilette verstopft",
          description: "Reinigung bei verstopfter Toilette",
          url: "https://rohrreinigung-kraft.de/service/toilette-verstopft"
        },
        priceSpecification: {
          "@type": "PriceSpecification",
          priceCurrency: "EUR",
          valueAddedTaxIncluded: true,
          minPrice: company.pricing.services.toiletteVerstopft.from
        }
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Rohrreinigungsnotdienst",
          description: "Einsatz bei akutem Rückstau nach telefonischer Abstimmung",
          url: "https://rohrreinigung-kraft.de/service/rohrreinigung-notdienst"
        },
        priceSpecification: {
          "@type": "PriceSpecification",
          priceCurrency: "EUR",
          valueAddedTaxIncluded: true,
          minPrice: company.pricing.services.notdienst.from
        }
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "TV-Kamerainspektion",
          description: "Professionelle Rohrinspektion mit HD-Kamera",
          url: "https://rohrreinigung-kraft.de/service/kamera-inspektion"
        },
        priceSpecification: {
          "@type": "PriceSpecification",
          priceCurrency: "EUR",
          valueAddedTaxIncluded: true,
          minPrice: company.pricing.services.kameraInspektion.from
        }
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Abflussreinigung",
          description: "Reinigung von Abflüssen in Küche, Bad und Dusche",
          url: "https://rohrreinigung-kraft.de/service/abflussreinigung"
        },
        priceSpecification: {
          "@type": "PriceSpecification",
          priceCurrency: "EUR",
          valueAddedTaxIncluded: true,
          minPrice: company.pricing.services.abflussreinigung.from
        }
      }
    ],
  },

  isPartOf: {
    "@type": "AdministrativeArea",
    name: "Mittelfranken",
    containedInPlace: {
      "@type": "AdministrativeArea",
      name: "Bayern",
      containedInPlace: {
        "@type": "Country",
        name: "Deutschland"
      }
    }
  }
};

export default function Home() {
  return (
    <>
      {/* Service catalogue for the business identified in the layout */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 1. Hero Section (the hero only) */}
      <HeroSection />

      {/* 2. Video Showcase - directly after the hero */}
      <VideoShowcase />

      {/* 3. Problem Selection + How We Work (moved out of the hero) */}
      <ProblemProcess />

      {/* 4. Pricing Preview - Important for Google Ads */}
      <PricingPreview />

      {/* 4. Trust Section */}
      <TrustSection />

      {/* 5. Contact Form */}
      <ContactForm />

      {/* 6. How It Works */}
      <HowItWorks />

      {/* 7. Why Us */}
      <WhyUs />

      {/* 8. Emergency Guide - Educational Content */}
      <EmergencyGuide />

      {/* 9. About Us */}
      <AboutUs />

      {/* 10. Testimonials */}
      <Testimonials />

      {/* 11. Gallery */}
      <Gallery />

      {/* 12. CTA Section */}
      <ServiceAreaSummary />
      <CTASection />
    </>
  );
}
