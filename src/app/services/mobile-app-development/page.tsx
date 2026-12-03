import type { Metadata } from "next";
import { Inter } from "next/font/google";
import BackToTop from "@/components/BackToTop";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import MobileAppPage from "@/components/mobile-app/MobileAppPage";
import WhatsAppButton from "@/components/WhatsAppButton";
import {
  CONTACT,
  FAQS,
  PAGE_URL,
  SEO_DESCRIPTION,
  SEO_KEYWORDS,
  SEO_TITLE,
  SERVICES,
  SITE_URL,
} from "@/data/mobile-app-page";
import "@/styles/home-theme.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const OG_IMAGE = "/home-services/App%20Development.jpg";
const OG_ALT =
  "RoyalTech Innovation mobile app development services for Android, iOS and cross-platform apps";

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
    images: [{ url: OG_IMAGE, width: 1200, height: 800, alt: OG_ALT }],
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
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "Mobile App Development",
      serviceType: "Mobile app development",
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
        name: "Mobile app development services",
        itemListElement: SERVICES.map((s) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: s.short,
            description: s.description[0],
          },
        })),
      },
    },
    {
      "@type": "BreadcrumbList",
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
          name: "Mobile App Development",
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

export default function MobileAppDevelopmentPage() {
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
        <MobileAppPage rootClass={inter.variable} />
      </main>
      <div className="home-theme">
        <Footer />
      </div>
      <BackToTop />
      <WhatsAppButton />
    </>
  );
}
