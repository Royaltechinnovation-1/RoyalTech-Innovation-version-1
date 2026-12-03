"use client";

import { OpenFormButton } from "@/components/FormModal";
import LeadCtaCard from "@/components/LeadCtaCard";
import "@/styles/about-consult.css";
import Image from "next/image";

/* Blue office banner behind the "Book a Session" card. */
const SESSION_BG_URL =
  "https://res.cloudinary.com/ugqc5gb8/image/upload/v1795733468/Modern_Blue_Office_with_Laptop_and_Plant.png";

export default function AboutConsult() {
  return (
    <div className="ax">
      <section className="ax-panel" aria-label="Book a consultation">
        <div className="ax-inner">
          <div className="ax-heading">
            <p>Let&apos;s bring your ideas to life!</p>

            <h2>Let&apos;s Create, Innovate, and Lead!</h2>

            <p className="ax-lead">
              Every great project starts with a simple conversation. Let&apos;s
              bring your ideas to life! Your next big success starts
              here—let&apos;s talk! Simply drop us a message, and our experts
              will reach out to you shortly.
            </p>
          </div>

          <div className="ax-grid">
            <LeadCtaCard
              eyebrow="Let's talk"
              title="Tell us about your project"
              description="Drop us a message and our experts will reach out to you shortly. Share what you want to build and we will suggest a practical next step."
              buttonLabel="Book consultation"
              popupTitle="Book a Consultation"
              source="about-consult"
              chips={["Expert reply shortly", "No obligation"]}
            />

            <aside className="ax-info">
              <p className="ax-label">
                <span className="ax-ico" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                  >
                    <path d="M12 3.2 19 6v5.2c0 4-2.7 6.9-7 8.6-4.3-1.7-7-4.6-7-8.6V6l7-2.8Z" />

                    <path d="M9.2 12.1 11 13.9 14.8 10" />
                  </svg>
                </span>
                Authorized Representative & Technical Head
              </p>

              <h3>RoyalTech Innovation</h3>

              <ul className="ax-people">
                <li>
                  <span className="ax-ico" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                    >
                      <circle cx="12" cy="8" r="3.1" />

                      <path d="M6.2 19.2c1.2-2.6 3.2-3.8 5.8-3.8s4.6 1.2 5.8 3.8" />
                    </svg>
                  </span>
                  Founder & CEO
                </li>

                <li>
                  <span className="ax-ico" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                    >
                      <circle cx="12" cy="8" r="3.1" />

                      <path d="M6.2 19.2c1.2-2.6 3.2-3.8 5.8-3.8s4.6 1.2 5.8 3.8" />
                    </svg>
                  </span>
                  Shreya
                </li>

                <li>
                  <span className="ax-ico" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                    >
                      <circle cx="12" cy="8" r="3.1" />

                      <path d="M6.2 19.2c1.2-2.6 3.2-3.8 5.8-3.8s4.6 1.2 5.8 3.8" />
                    </svg>
                  </span>
                  Mayank Royal
                </li>
              </ul>

              <ul className="ax-steps">
                <li>
                  <span className="ax-ico" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                    >
                      <circle cx="12" cy="12" r="8" />

                      <path d="M12 8v4.2l2.6 1.6" />
                    </svg>
                  </span>

                  <strong>We&apos;ll respond within 24 hours.</strong>
                </li>

                <li>
                  <span className="ax-ico" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                    >
                      <path d="M8 6h11M8 12h11M8 18h11" />

                      <path d="M4.5 6h.01M4.5 12h.01M4.5 18h.01" />
                    </svg>
                  </span>

                  <strong>Next Steps</strong>
                </li>

                <li>
                  <span className="ax-ico" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                    >
                      <path d="M7 3.5h7.2L19 8.2V20.5H7V3.5Z" />

                      <path d="M14 3.8V8.4h4.4M9.2 12.2h6.2M9.2 16h4.4" />
                    </svg>
                  </span>
                  Our UX Expert will collect project details and create a brief.
                </li>

                <li>
                  <span className="ax-ico" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                    >
                      <path d="M7 4.5h10v15l-5-2.4-5 2.4v-15Z" />

                      <path d="M9.5 9h5M9.5 12.2h5" />
                    </svg>
                  </span>
                  We&apos;ll prepare estimates and share a project proposal.
                </li>
              </ul>
            </aside>
          </div>
        </div>
      </section>

      <section className="ax-session" aria-label="Book a session">
        <div className="ax-session-card">
          <Image
            className="ax-session-bg"
            src={SESSION_BG_URL}
            alt="RoyalTech Innovation consultation session"
            fill
            sizes="(max-width: 1400px) 100vw, 1400px"
          />

          <div className="ax-session-copy-col">
            <p className="ax-session-label">Free Consultation</p>

            <h2>
              Book a Session with{" "}
              <span className="ax-session-accent">Our Experts!</span>
            </h2>

            <p className="ax-session-copy">
              Have a project in mind? Let&apos;s discuss your goals and find the
              right solution together.
            </p>

            <OpenFormButton
              className="ax-session-btn"

              title="Book a Session"

              source="about-book-session"
            >
              Book a Session <span aria-hidden="true">→</span>
            </OpenFormButton>
          </div>

          <ul className="ax-session-benefits">
            <li>
              <span className="ax-session-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path
                    d="M8 4.5h8a2 2 0 0 1 2 2V19l-3-1.6L12 19l-3-1.6L6 19V6.5a2 2 0 0 1 2-2Z"

                    stroke="currentColor"

                    strokeWidth="1.7"

                    strokeLinejoin="round"
                  />

                  <path
                    d="M9.5 9h5M9.5 12h5"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                  />
                </svg>
              </span>

              <div>
                <strong>Free Consultation</strong>

                <span>Discuss your ideas with our experts.</span>
              </div>
            </li>

            <li>
              <span className="ax-session-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path
                    d="M5 16.5 10 11l3.2 3.2L19 8"

                    stroke="currentColor"

                    strokeWidth="1.7"

                    strokeLinecap="round"

                    strokeLinejoin="round"
                  />

                  <path
                    d="M15.5 8H19v3.5"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>

              <div>
                <strong>Tailored Solutions</strong>

                <span>Get a plan that fits your business.</span>
              </div>
            </li>

            <li>
              <span className="ax-session-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <rect
                    x="4.5"
                    y="6"
                    width="15"
                    height="13.5"
                    rx="2"
                    stroke="currentColor"
                    strokeWidth="1.7"
                  />

                  <path
                    d="M8 4.5v3M16 4.5v3M4.5 10.5h15"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                  />

                  <path
                    d="m9.2 14.2 1.7 1.7 3.6-3.6"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>

              <div>
                <strong>No Commitment</strong>

                <span>Just honest advice and guidance.</span>
              </div>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
