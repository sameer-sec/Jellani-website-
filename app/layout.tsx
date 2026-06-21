import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://www.anwarjellani.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Muhammad Anwar Jellani | Chief Town Planner & Building Control Expert",
    template: "%s | Muhammad Anwar Jellani",
  },
  description:
    "Muhammad Anwar Jellani is a senior Town Planning, Architecture, and Building Control consultant with 29+ years of leadership across GHQ, DHA Lahore, DHA Islamabad, DHA Karachi, DHA Peshawar, and Bahria Town. Available for master planning, urban development, and regulatory consultancy.",
  keywords: [
    "Town Planning Consultant",
    "Chief Town Planner Pakistan",
    "Master Planning Expert",
    "Building Control Consultant",
    "DHA Town Planning",
    "Urban Development Consultant Pakistan",
    "Architectural Design Consultant",
    "Regulatory Framework Development",
    "Bye-Laws Development",
    "Muhammad Anwar Jellani",
  ],
  authors: [{ name: "Muhammad Anwar Jellani" }],
  creator: "Muhammad Anwar Jellani",
  alternates: { canonical: siteUrl },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Muhammad Anwar Jellani — Town Planning & Architecture Consultancy",
    title: "Muhammad Anwar Jellani | Chief Town Planner & Building Control Expert",
    description:
      "29+ years shaping cities, communities, and urban development across GHQ, four DHA authorities, Bahria Town, and government development agencies.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Muhammad Anwar Jellani — Chief Town Planner, Architect & Building Control Expert",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammad Anwar Jellani | Chief Town Planner & Building Control Expert",
    description:
      "29+ years shaping cities, communities, and urban development across GHQ, four DHA authorities, Bahria Town, and government development agencies.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Muhammad Anwar Jellani — Town Planning & Architecture Consultancy",
  description:
    "Senior Town Planning, Architecture, and Building Control consultancy led by Muhammad Anwar Jellani, with 29+ years of experience across DHA authorities, GHQ, and Bahria Town.",
  url: siteUrl,
  telephone: "+92-321-500-7175",
  address: {
    "@type": "PostalAddress",
    addressCountry: "PK",
  },
  founder: {
    "@type": "Person",
    name: "Muhammad Anwar Jellani",
    jobTitle: "Chief Town Planner, Architect & Building Control Expert",
    telephone: "+92-321-500-7175",
    address: { "@type": "PostalAddress", addressCountry: "PK" },
  },
  areaServed: "PK",
  serviceType: [
    "Master Planning",
    "Urban Development",
    "Building Control & Regulations",
    "Town Planning Consultancy",
    "Architectural Design",
    "Housing Scheme Development",
    "Regulatory Framework Development",
    "Urban Renewal Projects",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="antialiased bg-base text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
