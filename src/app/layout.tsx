import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingButtons from "@/components/layout/FloatingButtons";
import TrackingInit from "@/components/layout/TrackingInit";
import ConsentBanner from "@/components/layout/ConsentBanner";
import { company } from "@/data/company";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const poppins = Poppins({
  weight: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://rohrreinigung-kraft.de"),
  title: company.seo.defaultTitle,
  description: company.seo.defaultDescription,
  keywords: company.seo.keywords.join(", "),
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    other: [
      { rel: "android-chrome-192x192", url: "/android-chrome-192x192.png" },
      { rel: "android-chrome-512x512", url: "/android-chrome-512x512.png" },
    ],
  },
  manifest: "/site.webmanifest",
  openGraph: {
    title: company.seo.defaultTitle,
    description: company.seo.defaultDescription,
    locale: "de_DE",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "Rb-1R7PT7LPYi2K7kWjNX0b-FQALvyLymxsy62dN1jk",
  },
};

// Script to prevent theme flash - DEFAULT TO LIGHT MODE
const themeScript = `
  (function() {
    try {
      var theme = localStorage.getItem('theme');
      if (theme === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
        if (!theme) {
          localStorage.setItem('theme', 'light');
        }
      }
    } catch (e) {}
  })();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link rel="icon" href="/favicon.ico" />
        <meta name="theme-color" content="#3AB0FF" />
        {/* Schema.org LocalBusiness Structured Data - Basic info only, detailed schema in page.tsx */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "@id": "https://rohrreinigung-kraft.de/#organization",
              name: company.name,
              description: company.seo.defaultDescription,
              url: "https://rohrreinigung-kraft.de",
              logo: "https://rohrreinigung-kraft.de/logo.png",
              telephone: company.contact.phone,
              email: company.contact.email,
              address: {
                "@type": "PostalAddress",
                streetAddress: company.address.street,
                addressLocality: company.address.city,
                addressRegion: company.address.region,
                postalCode: company.address.zip,
                addressCountry: "DE",
              },
            }),
          }}
        />
      </head>
      <body
        className={`${inter.variable} ${poppins.variable} font-sans antialiased`}
      >
        <TrackingInit />
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <FloatingButtons />
        <ConsentBanner />
      </body>
    </html>
  );
}
