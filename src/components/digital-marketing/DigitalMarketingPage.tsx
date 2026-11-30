import "@/styles/services-showcase.css";
import "@/styles/digital-marketing.css";
import {
  Analytics,
  Ecosystem,
  Faq,
  FinalCta,
  Hero,
  Industries,
  Intro,
  Process,
  Services,
  Strategy,
  Why,
} from "./Sections";

/**
 * /services/digital-marketing: white, navy and blue, with a tinted rhythm between sections.
 * Hero (navy) → intro (white) → five services (white / tint / navy / white / tint) → ecosystem (navy)
 * → strategy (white) → analytics (navy) → industries (tint) → why (white) → process (navy) → FAQ (tint) → CTA.
 */
export default function DigitalMarketingPage({
  rootClass = "",
}: {
  rootClass?: string;
}) {
  return (
    <div className={`svx-root dm-root ${rootClass}`.trim()}>
      <Hero />
      <Intro />
      <Services />
      <Ecosystem />
      <Strategy />
      <Analytics />
      <Industries />
      <Why />
      <Process />
      <Faq />
      <FinalCta />
    </div>
  );
}
