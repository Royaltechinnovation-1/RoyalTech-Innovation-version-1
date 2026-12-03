"use client";

import { OpenFormButton } from "@/components/FormModal";
import LeadCtaCard from "@/components/LeadCtaCard";
import Image from "next/image";
import Link from "next/link";

const address = [
  "Gate No. 5, CP 67, Imperial Tower",
  "Chandigarh Int'l Airport Rd, behind CP67 Mall",
  "Sahibzada Ajit Singh Nagar, Punjab 160062",
];

const mapQuery =
  "Gate No. 5, Imperial Tower, CP 67, Chandigarh International Airport Road, behind CP67 Mall, Sahibzada Ajit Singh Nagar, Punjab 160062";
const mapSrc =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d606.5963093878761!2d76.72210642857482!3d30.678262440861037!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390fe9a2b8d4bbd1%3A0xff2f727b28bc64a0!2sRoyal%20Tech%20Innovation!5e0!3m2!1sen!2sin!4v1794823199475!5m2!1sen!2sin";
const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`;

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect
        x="3"
        y="5"
        width="18"
        height="14"
        rx="2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="m4 7 8 6 8-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 21s6-5.6 6-10a6 6 0 1 0-12 0c0 4.4 6 10 6 10Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <circle cx="12" cy="11" r="2" fill="currentColor" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M8 3.5h3l1.2 3-2 1.2a12 12 0 0 0 5.1 5.1l1.2-2 3 1.2v3A2 2 0 0 1 17.5 17 14.5 14.5 0 0 1 7 6.5 2 2 0 0 1 8 3.5Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function ContactPageContent() {
  return (
    <div className="cu">
      <section className="cu-hero" aria-label="Contact RoyalTech Innovation">
        <div className="cu-hero-inner">
          <p className="cu-badge">Contact Us</p>
          <h1>Let&apos;s talk about what you want to build</h1>
          <p>
            Tell us your goals and we will help you find a clear, practical next
            step.
          </p>
          <OpenFormButton
            className="cu-hero-btn"
            title="Send a message"
            source="contact-hero"
          >
            Send a message <span aria-hidden="true">→</span>
          </OpenFormButton>
        </div>
      </section>

      <section className="cu-wrap" id="contact" aria-label="Contact form">
        <div className="cu-layout">
          <aside className="cu-info">
            <div>
              <h2 className="cu-title">Our friendly team is here to help</h2>
              <a className="cu-mail" href="mailto:info@royaltechinnovation">
                <MailIcon />
                <span>info@royaltechinnovation</span>
              </a>
              <div className="cu-brand">
                <Image
                  src="/royaltech-logo.png"
                  alt="RoyalTech Innovation"
                  width={180}
                  height={56}
                  className="cu-brand-logo"
                />
              </div>
            </div>
            <div className="cu-blocks">
              <div>
                <h2>Come say hello to us at our HQs</h2>
                <p className="cu-place">
                  <strong>RoyalTech Innovation</strong>
                  Gate No. 5, CP 67, Imperial Tower
                  <br />
                  Behind CP67 Mall, Chandigarh Int&apos;l Airport Rd
                  <br />
                  Sahibzada Ajit Singh Nagar, Punjab 160062
                </p>
                <div className="cu-row">
                  <PinIcon />
                  <span>
                    Gate No. 5, Imperial Tower
                    <br />
                    Chandigarh Int&apos;l Airport Rd, behind CP67 Mall
                    <br />
                    Sahibzada Ajit Singh Nagar, Punjab 160062
                  </span>
                </div>
              </div>
              <div>
                <h2>Call us any time from Mon - Fri</h2>
                <div className="cu-row">
                  <PhoneIcon />
                  <div>
                    <p>
                      We are available Monday to Friday, 10:00 am to 6:30 pm.
                      Call or WhatsApp and we will confirm a time before you
                      travel.
                    </p>
                    <a href="tel:+918679016505">+91 86790 16505</a>
                  </div>
                </div>
              </div>
            </div>
          </aside>

          <LeadCtaCard
            eyebrow="Connect with us"
            title="Got Ideas? We've Got The Skills. Let's Team Up!"
            description="Share a short brief: what you want to build, who it is for, and when you hope to start. We reply with a clear next step, usually within one working day."
            buttonLabel="Book a free consultation"
            popupTitle="Book a Free Consultation"
            source="contact-page"
            chips={["Reply within 1 working day", "First session is free"]}
          />

          <div className="cu-map">
            <iframe
              title="Imperial Tower, Gate No. 5, CP 67 map"
              src={mapSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>

          <aside className="cu-visit">
            <p>Visit us</p>
            <h2>Gate No. 5, Imperial Tower</h2>
            <p className="cu-note">
              The pin marks the CP67 complex on Chandigarh International Airport
              Road. Imperial Tower is the office building behind CP67 Mall.
              Enter at Gate No. 5 and come up to RoyalTech Innovation.
            </p>
            <div className="cu-row">
              <PinIcon />
              <span>
                {address[0]}
                <br />
                {address[1]}
                <br />
                {address[2]}
              </span>
            </div>
            <a href={mapsLink} target="_blank" rel="noopener noreferrer">
              Get directions
            </a>
          </aside>
        </div>
      </section>

      <section className="cu-book" id="booking" aria-label="Book a session">
        <figure className="cu-book-art">
          <Image
            src="https://res.cloudinary.com/ugqc5gb8/image/upload/v1795729624/Untitled_Design.png"
            alt="Friendly RoyalTech guide pointing to Contact Us, Email, Call and Live Chat options"
            width={1500}
            height={1000}
            sizes="(max-width: 900px) 80vw, 46vw"
          />
        </figure>
        <div className="cu-book-text">
          <span>Let&apos;s Work Together</span>
          <h2>Book a Session with Our Experts!</h2>
          <p>
            Have an idea, a website, or a problem you want to solve? Book a
            first conversation and we will walk through scope, timeline, and a
            practical way to start. There is no charge for that session.
          </p>
          <Link href="tel:+918679016505">Call now →</Link>
        </div>
      </section>
    </div>
  );
}
