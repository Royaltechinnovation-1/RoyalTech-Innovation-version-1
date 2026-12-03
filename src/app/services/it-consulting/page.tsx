import type { Metadata } from "next";
import { Inter } from "next/font/google";
import BackToTop from "@/components/BackToTop";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import ItConsultingPage from "@/components/it-consulting/ItConsultingPage";
import WhatsAppButton from "@/components/WhatsAppButton";
import {
  CONTACT,
  FAQS,
  PAGE_URL,
  SEO_DESCRIPTION,
  SEO_H1,
  SEO_KEYWORDS,
  SEO_TITLE,
  SERVICES,
  SITE_URL,
} from "@/data/it-consulting-page";
import "@/styles/home-theme.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const OG_IMAGE = "/home-services/IT%20Consulting%201.png";
const OG_ALT =
  "RoyalTech Innovation IT consulting services: technology strategy, digital transformation, infrastructure and process optimization";

export const metadata: Metadata = {
  // `absolute` keeps the exact recommended title instead of adding the site-wide suffix.
  title: { absolute: SEO_TITLE },
  description: SEO_DESCRIPTION,
  keywords: SEO_KEYWORDS,
  alternates: { canonical: PAGE_URL },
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
  openGraph: {
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    url: PAGE_URL,
    siteName: "RoyalTech Innovation",
    type: "website",
    locale: "en_IN",
    images: [{ url: OG_IMAGE, width: 1080, height: 589, alt: OG_ALT }],
  },
  twitter: {
    card: "summary_large_image",
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    images: [{ url: OG_IMAGE, alt: OG_ALT }],
  },
};

/* The homepage already defines the full Organization node; reference it by @id here. */
const ORGANIZATION_ID = "https://www.royaltechinnovation.co.in/#organization";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: "RoyalTech Innovation",
      url: SITE_URL,
      email: CONTACT.email,
      telephone: "+91-86790-16505",
    },
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: SEO_TITLE,
      headline: SEO_H1,
      description: SEO_DESCRIPTION,
      inLanguage: "en-IN",
      isPartOf: { "@id": "https://www.royaltechinnovation.co.in/#website" },
      breadcrumb: { "@id": `${PAGE_URL}#breadcrumb` },
      about: { "@id": `${PAGE_URL}#service` },
    },
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "IT Consulting Services",
      serviceType: "IT consulting",
      description: SEO_DESCRIPTION,
      url: PAGE_URL,
      provider: { "@id": ORGANIZATION_ID },
      areaServed: [
        { "@type": "City", name: "Mohali" },
        { "@type": "City", name: "Chandigarh" },
        { "@type": "AdministrativeArea", name: "Punjab" },
        { "@type": "Country", name: "India" },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "IT consulting services",
        itemListElement: SERVICES.map((s) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: s.title,
            description: s.description[0],
            url: `${PAGE_URL}#${s.id}`,
          },
        })),
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        {
          "@type": "ListItem",
          position: 2,
          name: "Services",
          item: `${SITE_URL}/services`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "IT Consulting",
          item: PAGE_URL,
        },
      ],
    },
    {
      // The same questions and answers are visible in the FAQ accordion on the page.
      "@type": "FAQPage",
      mainEntity: FAQS.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function ItConsultingServicePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <div className="home-theme">
        <Header />
      </div>
      <main>
        <ItConsultingPage rootClass={inter.variable} />
      </main>
      <div className="home-theme">
        <Footer />
      </div>
      <BackToTop />
      <WhatsAppButton />
    </>
  );
}
