import type { Metadata, Viewport } from "next";
import { Inter_Tight } from "next/font/google";
import "./globals.css";
import {
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  TRUST_CONTACT,
} from "@/lib/site";

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const pageTitle = `${SITE_NAME} | Every child deserves the basics of life`;

const SITE_KEYWORDS = [
  "Anugrah Mahima Ministry Trust",
  "Anugrah Mahima",
  "Anugrah Mahima Ministry Trust Muzaffarnagar",
  "trust in Muzaffarnagar",
  "NGO in Muzaffarnagar",
  "charitable trust Uttar Pradesh",
  "child welfare India",
  "child education NGO",
  "child nutrition programme",
  "child safety India",
  "Muzaffarnagar charitable trust",
  "donate for children",
  "Children of Life",
  "Dinesh Kumar trust",
];

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: pageTitle,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  generator: "Next.js",
  keywords: SITE_KEYWORDS,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "nonprofit",
  classification: "Charitable trust, child welfare",
  alternates: {
    canonical: "/",
    languages: { "en-IN": "/" },
  },
  formatDetection: { telephone: true, address: true, email: true },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: SITE_NAME,
    title: pageTitle,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/images/hero.jpg",
        width: 1392,
        height: 752,
        alt: "Smiling schoolchildren supported by Anugrah Mahima Ministry Trust",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/images/hero.jpg",
        alt: "Smiling schoolchildren supported by Anugrah Mahima Ministry Trust",
      },
    ],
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
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? {
        verification: {
          google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
        },
      }
    : {}),
};

export const viewport: Viewport = {
  themeColor: "#23b26d",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

const organizationId = `${SITE_URL}/#organization`;
const websiteId = `${SITE_URL}/#website`;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "NGO",
      "@id": organizationId,
      name: SITE_NAME,
      alternateName: "Anugrah Mahima",
      legalName: SITE_NAME,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/icon.svg`,
      },
      image: `${SITE_URL}/images/hero.jpg`,
      description: SITE_DESCRIPTION,
      email: TRUST_CONTACT.email,
      telephone: TRUST_CONTACT.phones[0].replace(/\s/g, ""),
      director: { "@type": "Person", name: TRUST_CONTACT.director },
      founder: { "@type": "Person", name: TRUST_CONTACT.director },
      taxID: TRUST_CONTACT.pan,
      nonprofitStatus: "Nonprofit501c3",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Khanpur Subhash Colony, Mansoorpur",
        addressLocality: "Muzaffarnagar",
        addressRegion: "Uttar Pradesh",
        postalCode: "251203",
        addressCountry: "IN",
      },
      contactPoint: TRUST_CONTACT.phones.map((phone) => ({
        "@type": "ContactPoint",
        telephone: phone.replace(/\s/g, ""),
        contactType: "customer support",
        areaServed: "IN",
        availableLanguage: ["en", "hi"],
      })),
      areaServed: [
        { "@type": "Country", name: "India" },
        { "@type": "AdministrativeArea", name: "Uttar Pradesh" },
      ],
      knowsAbout: [
        "Child nutrition",
        "Child education",
        "Child health",
        "Child safety",
        "Shelter support",
        "Women welfare",
        "Skill development",
        "Rural development",
      ],
      knowsLanguage: ["en", "hi"],
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: SITE_URL,
      name: SITE_NAME,
      description: SITE_DESCRIPTION,
      inLanguage: "en-IN",
      publisher: { "@id": organizationId },
    },
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/#webpage`,
      url: SITE_URL,
      name: pageTitle,
      isPartOf: { "@id": websiteId },
      about: { "@id": organizationId },
      primaryImageOfPage: `${SITE_URL}/images/hero.jpg`,
      inLanguage: "en-IN",
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-IN" className={interTight.className}>
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
