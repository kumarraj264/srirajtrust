import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { TopEmergencyBar } from "@/components/TopEmergencyBar";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { LanguageProvider } from "@/components/LanguageContext";
import { HOSPITAL_INFO } from "@/data/hospital";

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const serif = Fraunces({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(HOSPITAL_INFO.domain),
  title: {
    default: `${HOSPITAL_INFO.name} | Patna's Trusted Multispecialty Hospital`,
    template: `%s | ${HOSPITAL_INFO.name}`,
  },
  description:
    "Sri Raj Trust Hospital (Est. 1985) in Mithapur, Patna offers 24/7 emergency & trauma care, general & laparoscopic surgery, orthopedics, obstetrics, neurology, ophthalmology, and diagnostics.",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/images/hospital-logo.png",
    apple: "/images/hospital-logo.png",
  },
  openGraph: {
    type: "website",
    url: HOSPITAL_INFO.domain,
    siteName: HOSPITAL_INFO.name,
    title: `${HOSPITAL_INFO.name} | Compassionate Multispecialty Care Since 1985`,
    description:
      "24/7 Emergency, Trauma, Surgical, and Multispecialty Hospital in Mithapur, Patna, Bihar.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const hospitalJsonLd = {
    "@context": "https://schema.org",
    "@type": "Hospital",
    name: HOSPITAL_INFO.name,
    url: HOSPITAL_INFO.domain,
    telephone: "+91-9155558888",
    email: HOSPITAL_INFO.email,
    foundingDate: "1985",
    address: {
      "@type": "PostalAddress",
      streetAddress: `${HOSPITAL_INFO.address.line1}, ${HOSPITAL_INFO.address.line2}`,
      addressLocality: HOSPITAL_INFO.address.city,
      addressRegion: HOSPITAL_INFO.address.state,
      postalCode: HOSPITAL_INFO.address.postalCode,
      addressCountry: "IN",
    },
    openingHours: "Mo-Su 00:00-23:59",
    sameAs: HOSPITAL_INFO.socialLinks.map((s) => s.href),
  };

  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body className="min-h-screen flex flex-col bg-white text-[#004D49]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(hospitalJsonLd) }}
        />
        <LanguageProvider>
          <TopEmergencyBar />
          <Navbar />
          <main className="flex-1 min-w-0">{children}</main>
          <Footer />
          <WhatsAppButton />
        </LanguageProvider>
      </body>
    </html>
  );
}
