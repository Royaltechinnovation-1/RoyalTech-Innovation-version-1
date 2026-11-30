import {
  ANALYTICS_ITEMS,
  EMAIL_FLOW,
  HERO_SERVICES,
  PLATFORMS,
} from "@/data/dm-page";

/*
 * Decorative, illustrative panels drawn with HTML/CSS. They show shape and structure only;
 * they contain no real client data, metrics or results (every panel is labelled "Illustrative").
 */

function Win({
  title,
  children,
  tone = "light",
}: {
  title: string;
  children: React.ReactNode;
  tone?: "light" | "dark";
}) {
  return (
    <div className={`dm-win dm-win--${tone}`} aria-hidden="true">
      <div className="dm-win-bar">
        <span />
        <span />
        <span />
        <em>{title}</em>
      </div>
      <div className="dm-win-body">{children}</div>
    </div>
  );
}

/* Hero: growth console with pillar chips */
export function HeroVisual() {
  const bars = [38, 44, 41, 52, 60, 57, 68, 74, 82, 91];
  return (
    <div
      className="dm-hv"
      role="img"
      aria-label="Illustration of a marketing console with rising bars and five channel labels: SEO, social media marketing, Google Ads, content marketing and email marketing"
    >
      <Win title="Campaign Console">
        <div className="dm-hv-kpis">
          <div>
            <span>Search</span>
            <i />
          </div>
          <div>
            <span>Social</span>
            <i />
          </div>
          <div>
            <span>Paid</span>
            <i />
          </div>
        </div>
        <div className="dm-hv-chart">
          {bars.map((h, i) => (
            <i key={i} style={{ height: `${h}%` }} />
          ))}
        </div>
        <span className="dm-note">Illustrative</span>
      </Win>
      <ul className="dm-hv-pills">
        {HERO_SERVICES.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
    </div>
  );
}

/* Intro: channels feeding one console */
export function IntroVisual() {
  const rows: [string, number][] = [
    ["Search", 82],
    ["Social", 64],
    ["Paid Ads", 73],
    ["Content", 58],
    ["Email", 46],
  ];
  return (
    <div
      className="dm-iv"
      role="img"
      aria-label="Illustration of five marketing channels feeding one shared plan"
    >
      <Win title="One Plan, Every Channel">
        <div className="dm-iv-rows">
          {rows.map(([label, w]) => (
            <div key={label} className="dm-iv-row">
              <span>{label}</span>
              <div>
                <i style={{ width: `${w}%` }} />
              </div>
            </div>
          ))}
        </div>
        <div className="dm-iv-foot">
          <span>Audience</span>
          <span>Engagement</span>
          <span>Enquiries</span>
        </div>
      </Win>
      <span className="dm-note">Illustrative</span>
    </div>
  );
}

/* Service: SEO structure */
export function SeoVisual() {
  const rows = [
    ["Technical health", 92],
    ["On-page structure", 84],
    ["Content depth", 76],
    ["Authority signals", 68],
  ] as const;
  return (
    <div
      className="dm-svis"
      role="img"
      aria-label="Illustration of an SEO structure: a keyword cluster branching into service pages, local pages and guides"
    >
      <Win title="Search Structure">
        <div className="dm-seo-tree">
          <div className="dm-seo-root">Keyword cluster</div>
          <div className="dm-seo-kids">
            <span>Service pages</span>
            <span>Local pages</span>
            <span>Guides &amp; FAQs</span>
          </div>
        </div>
        <div className="dm-seo-list">
          {rows.map(([k, v]) => (
            <div key={k}>
              <span>{k}</span>
              <div>
                <i style={{ width: `${v}%` }} />
              </div>
            </div>
          ))}
        </div>
      </Win>
      <span className="dm-note">Illustrative</span>
    </div>
  );
}

/* Service: social grid */
export function SocialVisual() {
  return (
    <div
      className="dm-social"
      role="img"
      aria-label="Illustration of a social content grid mixing reels, carousels, stories and posts"
    >
      <div className="dm-social-grid">
        <div className="dm-tile dm-tile--a">Reel</div>
        <div className="dm-tile dm-tile--b">Carousel</div>
        <div className="dm-tile dm-tile--c">Story</div>
        <div className="dm-tile dm-tile--d">Post</div>
      </div>
      <ul className="dm-platforms">
        {PLATFORMS.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
    </div>
  );
}

/* Service: paid search ad + funnel */
export function PpcVisual() {
  return (
    <div
      className="dm-ppc"
      role="img"
      aria-label="Illustration of a paid search ad above a conversion funnel from impressions to enquiries"
    >
      <div className="dm-ppc-ad">
        <span className="dm-ppc-tag">Ad</span>
        <strong>Your Brand: Headline That Matches the Search</strong>
        <span className="dm-ppc-url">yourbrand.com / services</span>
        <p>A clear offer, a relevant landing page and tracked conversions.</p>
      </div>
      <div className="dm-ppc-funnel">
        <div style={{ width: "100%" }}>Impressions</div>
        <div style={{ width: "76%" }}>Clicks</div>
        <div style={{ width: "48%" }}>Landing page visits</div>
        <div style={{ width: "26%" }}>Enquiries</div>
      </div>
    </div>
  );
}

/* Service: content calendar */
export function ContentVisual() {
  const cells = [
    "Blog",
    "Guide",
    "Video",
    "Post",
    "Email",
    "Case study",
    "FAQ",
    "Landing page",
  ];
  return (
    <div
      className="dm-content"
      role="img"
      aria-label="Illustration of a content calendar with blogs, guides, videos, posts, emails and FAQs"
    >
      <div className="dm-cal-head">
        <span>Content calendar</span>
        <span>Monthly plan</span>
      </div>
      <div className="dm-cal">
        {cells.map((c, i) => (
          <div key={c} className={`dm-cal-c dm-cal-c--${(i % 4) + 1}`}>
            {c}
          </div>
        ))}
      </div>
    </div>
  );
}

/* Service: email sequence (uses the six-step flow from the page data) */
export function EmailVisual() {
  return (
    <ol className="dm-flow" aria-label="Email automation flow">
      {EMAIL_FLOW.map((step, i) => (
        <li key={step.title}>
          <span className="dm-flow-n">{String(i + 1).padStart(2, "0")}</span>
          <strong>{step.title}</strong>
          <span>{step.text}</span>
        </li>
      ))}
    </ol>
  );
}

/* Ecosystem hub: website at the centre, six channel nodes around it */
const ECO_NODES = [
  "Search",
  "Content",
  "Social Media",
  "Advertising",
  "Leads",
  "Analytics",
];
export function EcosystemVisual() {
  return (
    <div
      className="dm-eco"
      role="img"
      aria-label="Diagram of search, content, social media, advertising, leads and analytics connected around a central website"
    >
      <svg className="dm-eco-lines" viewBox="0 0 400 400" aria-hidden="true">
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const a = (Math.PI * 2 * i) / 6 - Math.PI / 2;
          return (
            <line
              key={i}
              x1="200"
              y1="200"
              x2={200 + Math.cos(a) * 165}
              y2={200 + Math.sin(a) * 165}
            />
          );
        })}
      </svg>
      <div className="dm-eco-hub">
        <strong>Website</strong>
        <span>Turns visits into enquiries</span>
      </div>
      {ECO_NODES.map((n, i) => (
        <div key={n} className={`dm-eco-node dm-eco-node--${i + 1}`}>
          {n}
        </div>
      ))}
    </div>
  );
}

/* Analytics: dark dashboard */
export function AnalyticsVisual() {
  const channels = [
    { name: "Organic search", w: 84, tone: 1 },
    { name: "Paid search", w: 70, tone: 2 },
    { name: "Social", w: 62, tone: 3 },
    { name: "Email", w: 56, tone: 1 },
  ];
  return (
    <div
      className="dm-an"
      role="img"
      aria-label="Illustrative analytics dashboard with a trend line, channel bars and the metrics tracked"
    >
      <div className="dm-an-head">
        <span>Performance overview</span>
        <span className="dm-an-live">Illustrative</span>
      </div>
      <div className="dm-an-cols">
        <div className="dm-an-trend">
          <svg
            viewBox="0 0 300 120"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="dm-area" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#67e8f9" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#67e8f9" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0 96 L40 84 L80 88 L120 66 L160 72 L200 48 L240 52 L300 22 L300 120 L0 120 Z"
              fill="url(#dm-area)"
            />
            <path
              d="M0 96 L40 84 L80 88 L120 66 L160 72 L200 48 L240 52 L300 22"
              fill="none"
              stroke="#67e8f9"
              strokeWidth="2.5"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </div>
        <ul className="dm-an-list">
          {ANALYTICS_ITEMS.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>
      <div className="dm-an-channels">
        {channels.map((c) => (
          <div key={c.name}>
            <span>{c.name}</span>
            <div className="dm-an-bar">
              <i className={`t${c.tone}`} style={{ width: `${c.w}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* Final CTA: blueprint panel */
export function CtaVisual() {
  const lanes = ["Search", "Social", "Paid", "Content", "Email"];
  return (
    <div
      className="dm-cta-vis"
      role="img"
      aria-label="Blueprint of one marketing plan across search, social, paid, content and email"
    >
      <div className="dm-cta-steps">
        <span>Strategy</span>
        <span>Research</span>
        <span>Execute</span>
        <span>Measure</span>
        <span>Optimize</span>
      </div>
      {lanes.map((l) => (
        <div key={l} className="dm-cta-lane">
          <b>{l}</b>
          <i />
        </div>
      ))}
    </div>
  );
}
