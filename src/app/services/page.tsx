import BackToTop from "@/components/BackToTop";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import ServicesAiShowcase from "@/components/services-ai/ServicesAiShowcase";
import WhatsAppButton from "@/components/WhatsAppButton";
import {
  HERO_PRESENTER,
  SERVICE_SPECIALISTS,
  type AvatarAssetConfig,
} from "@/data/services-ai-showcase";
import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "@/styles/home-theme.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    absolute: "IT Services & AI Technology Solutions | RoyalTech Innovation",
  },
  description:
    "Explore RoyalTech Innovation's technology services through our AI-led digital specialists—web development, UI/UX design, mobile apps, custom software, generative AI, AI agents, CRM & ERP, SaaS, digital marketing, and Cloud & DevOps.",
  alternates: {
    canonical: "https://www.royaltechinnovation.co.in/services",
  },
  robots: {
    index: true,
    follow: true,
  },
  keywords: [
    "IT services",
    "RoyalTech Innovation services",
    "website development services",
    "custom software development",
    "mobile app development",
    "AI solutions",
    "AI agents automation",
    "SaaS development",
    "Cloud DevOps",
    "digital marketing services",
    "SEO services",
    "UI UX design services",
    "ERP CRM development",
  ],
  openGraph: {
    title: "IT Services & AI Technology Solutions | RoyalTech Innovation",
    description:
      "Meet the intelligence behind your digital future. Explore RoyalTech Innovation's full spectrum of web, mobile, AI, automation, CRM/ERP, SaaS, growth, and cloud services.",
    url: "https://www.royaltechinnovation.co.in/services",
    siteName: "RoyalTech Innovation",
    type: "website",
  },
};

function isRemoteAsset(candidate?: string): boolean {
  return Boolean(
    candidate &&
      (candidate.startsWith("https://") || candidate.startsWith("http://")),
  );
}

function resolvePublicFile(candidate?: string): string | undefined {
  if (!candidate) return undefined;
  // Cloudinary / CDN URLs are used as-is (do not require a local public/ file).
  if (isRemoteAsset(candidate)) return candidate;
  if (!candidate.startsWith("/")) return undefined;
  const fullPath = path.join(process.cwd(), "public", candidate.slice(1));
  return fs.existsSync(fullPath) ? candidate : undefined;
}

function resolveAvatarAssets(avatar: AvatarAssetConfig): AvatarAssetConfig {
  const baseImage = avatar.imageSrc;
  const altPng = baseImage?.replace(/\.webp$/i, ".png");
  const altWebm = avatar.videoSrc?.replace(/\.mp4$/i, ".webm");

  return {
    ...avatar,
    assetSlot: baseImage,
    videoSrc: resolvePublicFile(avatar.videoSrc) ?? resolvePublicFile(altWebm),
    imageSrc: resolvePublicFile(baseImage) ?? resolvePublicFile(altPng),
  };
}

export default function ServicesPage() {
  const heroAvatar = resolveAvatarAssets(HERO_PRESENTER.avatar);
  const specialists = SERVICE_SPECIALISTS.map((specialist) => ({
    ...specialist,
    avatar: resolveAvatarAssets(specialist.avatar),
  }));

  return (
    <>
      <div className="home-theme relative z-50">
        <Header />
      </div>
      <main>
        <ServicesAiShowcase
          rootClass={inter.variable}
          heroAvatar={heroAvatar}
          specialists={specialists}
        />
      </main>
      <div className="home-theme">
        <Footer />
      </div>
      <BackToTop />
      <WhatsAppButton />
    </>
  );
}
