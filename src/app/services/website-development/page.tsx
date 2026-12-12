import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import WhatsAppButton from "@/components/WhatsAppButton";
import WebDevelopmentPage from "@/components/WebDevelopmentPage";
import "@/styles/home-theme.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const PAGE_TITLE =
  "Website Development | WordPress & Shopify | RoyalTech";
const PAGE_DESCRIPTION =
  "RoyalTech Innovation offers professional website development, WordPress, Shopify, ecommerce, and custom web development services to help businesses grow online.";

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical:
      "https://www.royaltechinnovation.co.in/services/website-development",
  },
  robots: {
    index: true,
    follow: true,
  },
  keywords: [
    "Website Development",
    "Website Development Company Mohali",
    "SEO-Friendly Websites",
    "Responsive Web Design",
    "Next.js Development",
    "React Web Development",
    "Corporate Website Design",
    "eCommerce Website Development",
    "Custom Web Development India",
    "RoyalTech Innovation",
  ],
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: "https://www.royaltechinnovation.co.in/services/website-development",
    siteName: "RoyalTech Innovation",
    type: "website",
    images: [
      {
        url: "/home-services/web development.png",
        width: 1200,
        height: 630,
        alt: "RoyalTech Innovation Website Development Services",
      },
    ],
  },
};

export default function WebsiteDevelopmentPage() {
  return (
    <>
      <div className="home-theme">
        <Header />
      </div>
      <main>
        <WebDevelopmentPage rootClass={inter.variable} />
      </main>
      <div className="home-theme">
        <Footer />
      </div>
      <BackToTop />
      <WhatsAppButton />
    </>
  );
}
