import BackToTop from "@/components/BackToTop";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import RoyalTechHome from "@/components/royaltech-home/RoyalTechHome";
import WhatsAppButton from "@/components/WhatsAppButton";
import type { Metadata } from "next";
/* Imported after Header and Footer so these home-only overrides load after their base styles. */
import "@/styles/home-theme.css";

const SITE = "https://www.royaltechinnovation.co.in";

export const metadata: Metadata = {
  title: {
    absolute:
      "RoyalTech Innovation | IT Solutions, Website Development & SEO Company in Mohali",
  },
  description:
    "RoyalTech Innovation is an IT solutions company in Mohali offering website development, custom software, mobile apps, SEO, digital marketing, UI/UX, AI automation, and Cloud & DevOps for startups and enterprises.",
  keywords: [
    "IT company Mohali",
    "website development Mohali",
    "SEO company Punjab",
    "custom software development India",
    "mobile app development company",
    "digital marketing services Mohali",
    "AI automation company",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title:
      "RoyalTech Innovation | IT Solutions, Website Development & SEO Company",
    description:
      "Website development, custom software, mobile apps, SEO and IT consulting for growing businesses across India, the UK, and the UAE.",
    url: "/",
    type: "website",
    siteName: "RoyalTech Innovation",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE}/#organization`,
      name: "RoyalTech Innovation",
      url: SITE,
      logo: `${SITE}/royaltech-logo.png`,
      image: `${SITE}/royaltech-logo.png`,
      description:
        "IT solutions company and digital transformation partner delivering software development, website development, mobile apps, ERP, and IT consulting services.",
      email: "info@royaltechinnovation.co.in",
      telephone: "+91-86790-16505",
      address: {
        "@type": "PostalAddress",
        streetAddress:
          "Gate No. 5, CP 67, Imperial Tower, Behind CP67 Mall, Chandigarh Int'l Airport Rd",
        addressLocality: "Sahibzada Ajit Singh Nagar",
        addressRegion: "Punjab",
        postalCode: "160062",
        addressCountry: "IN",
      },
      areaServed: ["India", "United Kingdom", "United Arab Emirates"],
      sameAs: [
        "https://www.facebook.com/p/RoyalTech-Innovation-61596431871796/",
        "https://www.instagram.com/royaltechinnovat/",
        "https://www.youtube.com/channel/UCD7X5YC7rSwiNjRv-02OJyg",
        "https://www.behance.net/royaltechinnovation",
        "https://www.linkedin.com/company/royaltech-innovation/",
      ],
      knowsAbout: [
        "IT solutions",
        "digital transformation",
        "software development",
        "website development",
        "mobile app development",
        "SEO",
        "digital marketing services",
        "IT consulting",
        "AI agents",
        "Cloud DevOps",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      url: SITE,
      name: "RoyalTech Innovation",
      publisher: {
        "@id": `${SITE}/#organization`,
      },
      inLanguage: "en",
    },
    {
      "@type": "LocalBusiness",
      "@id": `${SITE}/#localbusiness`,
      name: "RoyalTech Innovation",
      image: `${SITE}/royaltech-logo.png`,
      url: SITE,
      telephone: "+91-86790-16505",
      address: {
        "@type": "PostalAddress",
        streetAddress:
          "Gate No. 5, CP 67, Imperial Tower, Behind CP67 Mall, Chandigarh Int'l Airport Rd",
        addressLocality: "Sahibzada Ajit Singh Nagar",
        addressRegion: "Punjab",
        postalCode: "160062",
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 30.678057,
        longitude: 76.723018,
      },
      priceRange: "$$",
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="home-theme">
        <Header />
      </div>
      <RoyalTechHome />
      <div className="home-theme">
        <Footer />
      </div>
      <BackToTop />
      <WhatsAppButton />
    </>
  );
}
