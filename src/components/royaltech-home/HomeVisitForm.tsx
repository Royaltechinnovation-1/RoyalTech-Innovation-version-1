"use client";

import { OpenFormButton } from "@/components/FormModal";

/** Home "Connect with us" panel. Opens the shared enquiry popup (same format as the whole site). */
export default function VisitForm({
  email,
  phone,
}: {
  email: string;
  phone: string;
}) {
  return (
    <div className="glass flex h-full flex-col rounded-[1.4rem] p-5 sm:rounded-[2rem] sm:p-8 md:p-10">
      <p className="text-xs tracking-[0.3em] text-accent uppercase">
        Connect with us
      </p>
      <h3 className="mt-4 text-2xl font-semibold text-white sm:text-3xl">
        Tell us about your project
      </h3>
      <p className="mt-3 text-base leading-7 text-white/70">
        Share a few details and our team replies with a clear next step, usually
        within one working day.
      </p>

      <div className="mt-6 flex flex-wrap gap-3">
        <OpenFormButton
          className="pill pill-accent"
          title="Start Your Project"
          source="home-contact-form"
        >
          Send a message →
        </OpenFormButton>
        <a href={`mailto:${email}`} className="pill pill-ghost">
          Email us
        </a>
        <a
          href={`tel:${phone.replace(/\s/g, "")}`}
          className="pill pill-ghost"
          aria-label={`Call now: ${phone}`}
          title={phone}
        >
          Call Now
        </a>
      </div>
    </div>
  );
}
