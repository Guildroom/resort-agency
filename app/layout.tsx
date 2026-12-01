import type { Metadata } from "next";
import localFont from "next/font/local";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/FloatingContact";
import PageOffset from "@/components/PageOffset";
import "./globals.css";

const cormorant = localFont({
  src: [
    {
      path: "../public/font/Cormorant_Garamond/CormorantGaramond-VariableFont_wght.ttf",
      weight: "300 700",
      style: "normal",
    },
    {
      path: "../public/font/Cormorant_Garamond/CormorantGaramond-Italic-VariableFont_wght.ttf",
      weight: "300 700",
      style: "italic",
    },
  ],
  variable: "--font-cormorant",
  display: "swap",
  fallback: ["Georgia", "Times New Roman", "serif"],
});

const dmSans = localFont({
  src: [
    {
      path: "../public/font/DM_Sans/DMSans-VariableFont_opsz,wght.ttf",
      weight: "100 1000",
      style: "normal",
    },
    {
      path: "../public/font/DM_Sans/DMSans-Italic-VariableFont_opsz,wght.ttf",
      weight: "100 1000",
      style: "italic",
    },
  ],
  variable: "--font-dm-sans",
  display: "swap",
  fallback: ["system-ui", "Arial", "sans-serif"],
});

const siteUrl = "https://lescapaderesort.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "L'escapade Resort - Where Nature Meets Luxury",
  description: "Experience unparalleled luxury in pristine wilderness. L'escapade Resort offers world-class amenities, sustainable practices, and breathtaking mountain vistas for the ultimate escape.",
  applicationName: "L'escapade Resort",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "L'escapade Resort",
    title: "L'escapade Resort - Where Nature Meets Luxury",
    description: "Experience unparalleled luxury in pristine wilderness. L'escapade Resort offers world-class amenities, sustainable practices, and breathtaking mountain vistas for the ultimate escape.",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "L'escapade Resort",
      url: `${siteUrl}/`,
      logo: {
        "@type": "ImageObject",
        "@id": `${siteUrl}/#logo`,
        url: `${siteUrl}/brand/logo-512.png`,
        contentUrl: `${siteUrl}/brand/logo-512.png`,
        width: 512,
        height: 512,
        caption: "L'escapade Resort",
      },
      image: { "@id": `${siteUrl}/#logo` },
      email: "intouch@lescapaderesort.com",
      telephone: "+62 81125062345",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Alassari, Desa Pacung, Kec. Tejakula",
        addressLocality: "Kabupaten Buleleng",
        addressRegion: "Bali",
        postalCode: "81173",
        addressCountry: "ID",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: `${siteUrl}/`,
      name: "L'escapade Resort",
      alternateName: "Lescapade Resort",
      publisher: { "@id": `${siteUrl}/#organization` },
      inLanguage: "en",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <Header />
        <PageOffset>{children}</PageOffset>
        <Footer />
        <FloatingContact />
      </body>
    </html>
  );
}
