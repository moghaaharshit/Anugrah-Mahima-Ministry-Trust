import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { objectives } from "@/lib/objectives";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const objectivesDescription =
  "The 63 objectives of Anugrah Mahima Ministry Trust, Muzaffarnagar, cover spiritual life, education, health, child safety, women's welfare, skill development, the environment and rural development.";

const objectivesTitle = `Objectives of the Trust | ${SITE_NAME}`;

export const metadata: Metadata = {
  title: "Objectives of the Trust",
  description: objectivesDescription,
  keywords: [
    "Anugrah Mahima Ministry Trust objectives",
    "trust objectives Muzaffarnagar",
    "charitable trust objects",
    "child welfare objectives",
    "women welfare Uttar Pradesh",
  ],
  alternates: { canonical: "/objectives" },
  openGraph: {
    type: "article",
    url: "/objectives",
    siteName: SITE_NAME,
    locale: "en_IN",
    title: objectivesTitle,
    description: objectivesDescription,
    images: [
      {
        url: "/images/education.jpg",
        width: 1392,
        height: 752,
        alt: "Schoolchildren raising their hands in a classroom",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: objectivesTitle,
    description: objectivesDescription,
    images: ["/images/education.jpg"],
  },
};

const webPage = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: objectivesTitle,
  description: objectivesDescription,
  url: `${SITE_URL}/objectives`,
  inLanguage: "en-IN",
  isPartOf: { "@id": `${SITE_URL}/#website` },
  about: { "@id": `${SITE_URL}/#organization` },
};

const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: SITE_URL,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Objectives of the Trust",
      item: `${SITE_URL}/objectives`,
    },
  ],
};

export default function ObjectivesPage() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />

      <main id="main">
        <section className="objectives-hero">
          <div className="container">
            <span className="eyebrow">Anugrah Mahima Ministry Trust</span>
            <h1 className="display objectives-title">Objectives of the Trust</h1>
            <p className="objectives-intro">
              These 63 objectives define our work, from spiritual life and
              education to health, safety, livelihood and the environment.
              Every programme we run must serve one of them, and every rupee is
              reported against them.
            </p>
            <div className="objectives-tags" aria-label="Focus areas">
              <span>Spiritual life</span>
              <span>Education</span>
              <span>Health</span>
              <span>Women &amp; children</span>
              <span>Skills</span>
              <span>Environment</span>
            </div>
          </div>
        </section>

        <section className="objectives-body" aria-label="List of objectives">
          <div className="container">
            <ol className="obj-grid">
              {objectives.map((text, index) => (
                <li key={index} className="obj-item">
                  <span className="obj-num">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="obj-text">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="objectives-cta-wrap">
          <div className="container">
            <div className="objectives-cta">
              <div>
                <h2>Help us deliver these objectives.</h2>
                <p>
                  Your time, skills or donation move this work forward. Talk to
                  our team about the pillar that matters most to you.
                </p>
              </div>
              <div className="objectives-cta-actions">
                <Link className="btn btn-solid" href="/#contact">
                  Contact the trust
                </Link>
                <Link className="btn btn-outline-dark" href="/#pillars">
                  Explore the six pillars
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([breadcrumb, webPage]),
        }}
      />
    </>
  );
}
