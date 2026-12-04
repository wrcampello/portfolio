import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://wilcampellodev.vercel.app"),
  title:
    "Wilson Ramires — Desenvolvedor Web | PHP, WordPress, React & Next.js",
  description:
    "Desenvolvedor Web com mais de 22 anos de experiência. Especialista em sites e portais de alta performance em PHP, WordPress, Laravel, React e Next.js.",
  keywords: [
    "Desenvolvedor",
    "Desenvolvedor Web",
    "Desenvolvedor Site",
    "Desenvolvedor PHP",
    "Desenvolvedor WordPress",
    "Desenvolvedor React",
    "Desenvolvedor Next.js",
    "Criar Site",
    "Desenvolvimento Web",
    "Programador Web",
    "Desenvolvedor Freelancer",
    "Contratar Desenvolvedor",
    "Desenvolvedor para Empresa",
    "Criação de Sites",
    "Desenvolvimento de Sites",
  ],
  authors: [{ name: "Wilson Ramires" }],
  creator: "Wilson Ramires",
  publisher: "Wilson Ramires",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://wilcampellodev.vercel.app",
    title: "Wilson Ramires — Desenvolvedor Web Sênior",
    description:
      "Desenvolvedor Web com mais de 22 anos de experiência em portais de grande porte, PHP, WordPress, React e Next.js.",
    siteName: "Wilson Ramires — Desenvolvedor Web",
    images: [
      {
        url: "/wilson.jpg",
        width: 800,
        height: 800,
        alt: "Wilson Ramires — Desenvolvedor Web",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Wilson Ramires — Desenvolvedor Web Sênior",
    description:
      "Desenvolvedor Web com mais de 22 anos de experiência em portais, PHP, WordPress, React e Next.js.",
    images: ["/wilson.jpg"],
  },
  icons: {
    icon: "/favicon.svg",
  },
  verification: {
    google: "kzaeMS85Efz94aeKjVnqtT0xBPk2K3buiXqcPUUGe88",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Wilson Ramires",
    jobTitle: "Desenvolvedor Web",
    description:
      "Desenvolvedor Web profissional com mais de 22 anos de experiência em desenvolvimento de sites, portais corporativos, PHP, WordPress, React e Next.js",
    url: "https://wilcampellodev.vercel.app",
    sameAs: [
      "https://www.linkedin.com/in/wilson-ramires-20aa701ab/",
      "https://github.com/wrcampello",
      "https://www.instagram.com/wil_campll/",
      "https://www.facebook.com/ramires.vivid",
    ],
    knowsAbout: [
      "Desenvolvimento Web",
      "PHP",
      "WordPress",
      "Laravel",
      "JavaScript",
      "React",
      "Next.js",
      "Criação de Sites",
      "Desenvolvimento de Portais Corporativos",
    ],
    offers: {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        serviceType: "Desenvolvimento Web",
        description: "Serviços de desenvolvimento de sites e aplicações web",
        provider: {
          "@type": "Person",
          name: "Wilson Ramires",
        },
        areaServed: "BR",
        availableChannel: {
          "@type": "ServiceChannel",
          serviceUrl: "https://wilcampellodev.vercel.app",
        },
      },
    },
  };

  return (
    <html lang="pt-BR" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased selection:bg-emerald-500/30 selection:text-emerald-50`}
      >
        <Script
          id="structured-data"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
      </body>
    </html>
  );
}
