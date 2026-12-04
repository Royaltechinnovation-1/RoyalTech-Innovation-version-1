import Image from "next/image";
import { ArrowRight, MapPin } from "lucide-react";
import { OpenFormButton } from "@/components/FormModal";
import "./final-cta.css";

export type FinalCtaSectionProps = {
  id?: string;
  titleId: string;
  tag: string;
  title: string;
  description: string;
  primaryLabel: string;
  secondaryLabel: string;
  primaryService: string;
  secondaryService: string;
  primarySource: string;
  secondarySource: string;
  phoneHref?: string;
  phoneLabel?: string;
  email?: string;
  location?: string;
};



export function FinalCtaSection({
  id,
  titleId,
  tag,
  title,
  description,
  primaryLabel,
  secondaryLabel,
  primaryService,
  secondaryService,
  primarySource,
  secondarySource,
  phoneHref = "tel:+918679016505",
  phoneLabel = "+91 86790 16505",
  email = "info@royaltechinnovation.co.in",
  location = "CP 67, Mohali, Punjab",
}: FinalCtaSectionProps) {
  return (
    <section className="rtf-section" id={id} aria-labelledby={titleId}>
      <div className="rtf-wrap">
        <div className="rtf-card">
          <div className="rtf-copy">
            <span className="rtf-tag">{tag}</span>
            <h2 className="rtf-title" id={titleId}>
              {title}
            </h2>
            <p className="rtf-text">{description}</p>
            <div className="rtf-actions">
              <OpenFormButton
                className="rtf-btn rtf-btn--primary"
                title={primaryLabel}
                service={primaryService}
                source={primarySource}
              >
                {primaryLabel}
                <ArrowRight size={18} aria-hidden="true" />
              </OpenFormButton>
              <OpenFormButton
                className="rtf-btn rtf-btn--outline"
                title={secondaryLabel}
                service={secondaryService}
                source={secondarySource}
              >
                {secondaryLabel}
              </OpenFormButton>
            </div>
            <div className="rtf-meta">
              <span className="rtf-location">
                <MapPin size={14} aria-hidden="true" />
                {location}
              </span>
              <a
                className="rtf-link"
                href={phoneHref}
                aria-label={`Call now: ${phoneLabel}`}
                title={phoneLabel}
              >
                Call Now
              </a>
              <a className="rtf-link" href={`mailto:${email}`}>
                {email}
              </a>
            </div>
          </div>
          <div className="rtf-media">
            <Image
              className="rtf-image"
              src="https://res.cloudinary.com/ugqc5gb8/image/upload/v1796200301/Untitled_Design1.png"
              alt="RoyalTech Innovation software development consultation"
              fill
              sizes="(min-width: 960px) 40vw, 92vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
