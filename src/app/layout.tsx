import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Cinzel, Noto_Sans_Telugu, Plus_Jakarta_Sans } from "next/font/google";

import { Footer } from "@/components/footer";
import { LanguageProvider } from "@/components/language-context";
import { Navbar } from "@/components/navbar";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { DevBrandBadge } from "@/components/dev-brand-badge";
import "./globals.css";

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const telugu = Noto_Sans_Telugu({
  variable: "--font-telugu",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://vinjamuri.in"),
  title: {
    default: "Sri Sudarshan Vastu Jyothishalayam | Vedic Astrology & Vastu in Bapatla",
    template: "%s | Sri Sudarshan Vastu Jyothishalayam",
  },
  description:
    "Vedic astrology, Vastu Shastra, horoscope, palmistry and NRI consultations in Bapatla, Andhra Pradesh. Zero upfront fee—pay only after you are satisfied.",
  keywords: [
    "Vedic astrology Bapatla",
    "Vastu consultant Andhra Pradesh",
    "Sri Sudarshan Vastu Jyothishalayam",
    "Sri Vinjamuri Rajendra Prasad",
    "NRI astrology consultation",
    "Telugu astrology",
    "horoscope consultation",
    "marriage matching",
    "muhurtham",
    "palmistry",
    "Vastu remedies",
  ],
  authors: [{ name: "Sri Vinjamuri Rajendra Prasad garu" }],
  creator: "Sri Sudarshan Vastu Jyothishalayam",
  publisher: "Sri Sudarshan Vastu Jyothishalayam",
  category: "Astrology and Spiritual Consultation",
  alternates: { canonical: "/" },
  // Paste the exact Google Search Console HTML verification token here.
  verification: {
    google: "MRIxZBj5tXe-yvuhnDhzqhQ4OWSd_CioKvwtl3EZPbA",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", type: "image/x-icon", sizes: "32x32" },
    ],
    shortcut: ["/icon.svg"],
    apple: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    alternateLocale: ["te_IN"],
    url: "https://vinjamuri.in",
    siteName: "Sri Sudarshan Vastu Jyothishalayam",
    title: "Vedic Astrology & Vastu Consultation in Andhra Pradesh",
    description:
      "Personal horoscope, Vastu, palmistry, marriage matching and remedial guidance with Sri Vinjamuri Rajendra Prasad garu.",
    images: [
      {
        url: "/guruji.jpg",
        width: 900,
        height: 1050,
        alt: "Sri Vinjamuri Rajendra Prasad Garu — Vedic Astrology and Vastu Guidance",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sri Sudarshan Vastu Jyothishalayam",
    description:
      "Trusted Vedic astrology and Vastu guidance in Bapatla, Andhra Pradesh.",
    images: ["/guruji.jpg"],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Sri Sudarshan Vastu Jyothishalayam",
  alternateName: "Sri Vinjamuri Rajendra Prasad garu",
  url: "https://vinjamuri.in",
  telephone: "+91-97045-27404",
  email: "sudarshanbhaktivlogs@gmail.com",
  description:
    "Vedic astrology, Vastu Shastra, palmistry, horoscope analysis, marriage matching, muhurtham and personalised spiritual remedies.",
  areaServed: ["India", "Andhra Pradesh", "Bapatla", "Global NRI clients"],
  image: "https://vinjamuri.in/guruji.jpg",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Rajavolu (Village), Cherukupalli (Md)",
    addressLocality: "Rajavolu",
    addressRegion: "Andhra Pradesh",
    postalCode: "522259",
    addressCountry: "IN",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:00",
      closes: "20:00",
    },
  ],
  sameAs: [
    "https://www.youtube.com/@SudarshanBhaktivlogs",
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${cinzel.variable} ${jakarta.variable} ${telugu.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="bg-[#f8f3ea] text-slate-800 antialiased">
        <LanguageProvider>
          <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(217,119,6,0.13),transparent_28%),radial-gradient(circle_at_bottom_right,_rgba(120,119,198,0.08),transparent_28%),#f8f3ea]">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <WhatsAppButton />
            <DevBrandBadge />
          </div>
        </LanguageProvider>
      </body>
    </html>
  );
}
