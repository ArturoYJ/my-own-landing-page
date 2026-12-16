import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono, Inter } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono-var",
  display: "swap",
});

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Arturo Yion Jaime",
  url: "https://arturoyion.com",
  jobTitle: "Software Engineer",
  email: "yionjaime@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Tuxtla Gutiérrez",
    addressRegion: "Chiapas",
    addressCountry: "MX",
  },
  sameAs: [
    "https://github.com/ArturoYJ",
    "https://www.linkedin.com/in/arturo-yion",
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://arturoyion.com"),
  alternates: {
    canonical: "/",
  },
  title: "Arturo Yion Jaime — Software Engineer",
  description:
    "Portafolio de Arturo Yion Jaime. Ingeniero de Software especializado en Clean Architecture, SOLID, stack PERN, Kotlin/Ktor, Angular, pruebas E2E y despliegue Cloud en AWS.",
  keywords: [
    "Software Engineer",
    "Full Stack Developer",
    "Next.js",
    "Node.js",
    "PostgreSQL",
    "Kotlin",
    "Ktor",
    "Angular",
    "AWS",
    "Clean Architecture",
    "Arturo Yion Jaime",
  ],
  authors: [{ name: "Arturo Yion Jaime", url: "https://arturoyion.com" }],
  creator: "Arturo Yion Jaime",
  openGraph: {
    type: "website",
    locale: "es_MX",
    url: "https://arturoyion.com",
    title: "Arturo Yion Jaime — Software Engineer",
    description:
      "Ingeniero de Software especializado en sistemas escalables con Clean Architecture, SOA, Arquitectura Hexagonal, stack PERN y AWS.",
    siteName: "Arturo Yion Jaime — Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Arturo Yion Jaime — Software Engineer",
    description:
      "Sistemas escalables bajo Clean Architecture, SOA, Arquitectura Hexagonal, stack PERN y AWS.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      data-scroll-behavior="smooth"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body suppressHydrationWarning>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </body>
    </html>
  );
}
