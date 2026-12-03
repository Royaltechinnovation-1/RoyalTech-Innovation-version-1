export interface AvatarAssetConfig {
  /**
   * Drop transparent PNG/WebP human avatar portraits into `public/avatars/`
   * using these exact paths to replace the holographic neural presenter stage.
   */
  imageSrc?: string;
  /**
   * Optional looping transparent/alpha or studio-lit avatar video (WebM/MP4).
   * When present and loadable, takes precedence over `imageSrc`.
   */
  videoSrc?: string;
  /** Expected asset slot path shown as a data attribute for handoff clarity. */
  assetSlot?: string;
  /** Accessible description for screen readers. */
  alt: string;
  /** Subtle directional gaze toward the left-hand service content on desktop. */
  gazeDirection: "left" | "center";
  /** Accent tint for subtle behind-avatar studio rim lighting. */
  accentHex: string;
  /** Secondary glow color for orbital holographic elements. */
  secondaryHex: string;
}

export interface HolographicMetric {
  label: string;
  value: string;
}

export interface ServiceSpecialist {
  id: string;
  /** Optional legacy hash alias so existing inbound links keep working. */
  hashAlias?: string;
  number: string;
  shortLabel: string;
  serviceName: string;
  avatarName: string;
  avatarTitle: string;
  introduction: string;
  description: string;
  technologies: string[];
  services: string[];
  href: string;
  ctaLabel: string;
  secondaryLink?: {
    href: string;
    label: string;
  };
  iconKey:
    | "web"
    | "design"
    | "mobile"
    | "software"
    | "ai"
    | "agents"
    | "crm"
    | "saas"
    | "marketing"
    | "cloud";
  floatingChips: [string, string, string];
  hudMetrics: [HolographicMetric, HolographicMetric];
  avatar: AvatarAssetConfig;
}

export const SERVICES_BG_VIDEO_URL =
  "https://res.cloudinary.com/ugqc5gb8/video/upload/v1796128619/gemini_generated_video_a8aa79c9.mp4";

export const HERO_PRESENTER = {
  eyebrow: "ROYALTECH INNOVATION | TECHNOLOGY SERVICES",
  headline: "Meet the Intelligence Behind Your Digital Future",
  supportingText:
    "Explore our technology solutions through a team of intelligent digital specialists.",
  primaryCta: "Explore Our Services",
  secondaryCta: "Talk to Our Team",
  avatarName: "Elena",
  avatarTitle: "Principal AI Technology Presenter",
  statusLabel: "10 Specialized Practices Online",
  floatingChips: [
    "Enterprise Architecture",
    "AI-Native Engineering",
    "Cloud-Scale Delivery",
  ] as [string, string, string],
  avatar: {
    videoSrc:
      "https://res.cloudinary.com/ulr6iuyv/video/upload/v1796275741/gemini_generated_video_4ea8962d.mp4",
    alt: "Elena, Principal AI Technology Presenter at RoyalTech Innovation",
    gazeDirection: "left" as const,
    accentHex: "#38bdf8",
    secondaryHex: "#2563eb",
  },
};

export const SERVICE_SPECIALISTS: ServiceSpecialist[] = [
  {
    id: "web-development",
    number: "01",
    shortLabel: "Web Dev",
    serviceName: "Web Development",
    avatarName: "Alex",
    avatarTitle: "Web Development Specialist",
    introduction:
      "I build powerful digital experiences that turn your vision into reality.",
    description:
      "High-performance websites, e-commerce platforms, and custom web applications engineered for speed, search visibility, and enterprise reliability.",
    technologies: [
      "Next.js",
      "React",
      "Node.js",
      "WordPress",
      "Shopify",
      "HTML",
      "CSS",
      "JavaScript",
    ],
    services: [
      "Custom Website Development",
      "Business Websites",
      "E-Commerce Websites",
      "CMS Development",
    ],
    href: "/services/website-development",
    ctaLabel: "Explore Web Development",
    iconKey: "web",
    floatingChips: ["Core Web Vitals", "SSR & Edge Ready", "SEO Architecture"],
    hudMetrics: [
      { label: "Stack", value: "Next.js · React" },
      { label: "Focus", value: "Speed & Conversion" },
    ],
    avatar: {
      imageSrc: "https://res.cloudinary.com/ulr6iuyv/image/upload/v1796274070/155f7659-64ce-4861-977f-e7877c1c3caf.png",
      alt: "Alex, Web Development Specialist",
      gazeDirection: "left",
      accentHex: "#38bdf8",
      secondaryHex: "#2563eb",
    },
  },
  {
    id: "ui-ux-design",
    number: "02",
    shortLabel: "UI/UX",
    serviceName: "UI/UX Design",
    avatarName: "Sophia",
    avatarTitle: "Digital Experience Designer",
    introduction:
      "I transform ideas into intuitive and beautiful digital experiences.",
    description:
      "Research-backed interfaces, scalable design systems, and interactive prototypes crafted to make complex digital products effortless to use.",
    technologies: ["Figma", "Wireframes", "Prototyping", "Design Systems"],
    services: [
      "UI Design",
      "UX Research",
      "Mobile UI",
      "Dashboard Design",
      "Product Design",
    ],
    href: "/services/ui-ux-design",
    ctaLabel: "Explore UI/UX Design",
    iconKey: "design",
    floatingChips: ["Design Systems", "Interactive Prototypes", "UX Flows"],
    hudMetrics: [
      { label: "Craft", value: "Figma · Systems" },
      { label: "Focus", value: "Clarity & Retention" },
    ],
    avatar: {
      imageSrc: "https://res.cloudinary.com/ulr6iuyv/image/upload/v1796273983/37581dc8-7f95-42d2-ae0f-0ccdc6aed947.png",
      alt: "Sophia, Digital Experience Designer",
      gazeDirection: "left",
      accentHex: "#67e8f9",
      secondaryHex: "#3b82f6",
    },
  },
  {
    id: "mobile-app-development",
    number: "03",
    shortLabel: "Mobile",
    serviceName: "Mobile App Development",
    avatarName: "Ethan",
    avatarTitle: "Mobile Technology Specialist",
    introduction:
      "I create seamless mobile experiences that connect businesses with their customers.",
    description:
      "Responsive native and cross-platform iOS and Android applications engineered with smooth performance, secure APIs, and store-ready polish.",
    technologies: ["React Native", "Flutter", "Android", "iOS"],
    services: [
      "Mobile App Development",
      "Cross-Platform Applications",
      "App Maintenance",
    ],
    href: "/services/mobile-app-development",
    ctaLabel: "Explore Mobile Development",
    iconKey: "mobile",
    floatingChips: ["iOS & Android", "60fps Native Feel", "Offline Sync"],
    hudMetrics: [
      { label: "Platforms", value: "iOS · Android" },
      { label: "Core", value: "React Native · Flutter" },
    ],
    avatar: {
      imageSrc: "https://res.cloudinary.com/ulr6iuyv/image/upload/v1796273983/dcc3027c-cf81-42dd-82a5-992be945f9b1.png",
      alt: "Ethan, Mobile Technology Specialist",
      gazeDirection: "left",
      accentHex: "#38bdf8",
      secondaryHex: "#0284c7",
    },
  },
  {
    id: "custom-software-development",
    number: "04",
    shortLabel: "Software",
    serviceName: "Custom Software Development",
    avatarName: "Noah",
    avatarTitle: "Software Solutions Architect",
    introduction:
      "I design intelligent software solutions tailored to your business challenges.",
    description:
      "Bespoke web applications, internal portals, and API ecosystems architected around your exact workflows, security standards, and growth roadmap.",
    technologies: ["Node.js", "React", "Python", "APIs", "Databases"],
    services: [
      "Custom Software",
      "Business Applications",
      "Workflow Systems",
      "Software Integration",
    ],
    href: "/services/custom-software-development",
    ctaLabel: "Explore Custom Software",
    iconKey: "software",
    floatingChips: ["Modular APIs", "Role-Based Access", "Clean Data Layer"],
    hudMetrics: [
      { label: "Architecture", value: "API-First" },
      { label: "Runtime", value: "Node · Python" },
    ],
    avatar: {
      imageSrc: "https://res.cloudinary.com/ulr6iuyv/image/upload/v1796273983/bbd28609-8fb3-4da9-9f82-db22412f4028.png",
      alt: "Noah, Software Solutions Architect",
      gazeDirection: "left",
      accentHex: "#60a5fa",
      secondaryHex: "#1d4ed8",
    },
  },
  {
    id: "ai-generative-ai",
    number: "05",
    shortLabel: "AI & GenAI",
    serviceName: "AI & Generative AI",
    avatarName: "Aria",
    avatarTitle: "AI Solutions Specialist",
    introduction:
      "I bring artificial intelligence into your business to make work smarter, faster and more efficient.",
    description:
      "Production-grade LLM applications, custom AI assistants, and predictive analytics embedded securely into your products and decision workflows.",
    technologies: [
      "Generative AI",
      "LLMs",
      "AI Integration",
      "Machine Learning",
    ],
    services: [
      "AI Applications",
      "AI Chatbots",
      "Generative AI Solutions",
      "Intelligent Analytics",
    ],
    href: "/services/generative-ai-solutions",
    ctaLabel: "Explore AI Solutions",
    secondaryLink: {
      href: "/services/ai-chatbots-virtual-assistants",
      label: "AI Chatbots",
    },
    iconKey: "ai",
    floatingChips: ["RAG Pipelines", "LLM Orchestration", "Predictive Models"],
    hudMetrics: [
      { label: "Intelligence", value: "LLMs · ML" },
      { label: "Deployment", value: "Enterprise Secure" },
    ],
    avatar: {
      imageSrc: "https://res.cloudinary.com/ulr6iuyv/image/upload/v1796273982/2c579aef-6a89-41e7-8977-8603d8e06dbc.png",
      alt: "Aria, AI Solutions Specialist",
      gazeDirection: "left",
      accentHex: "#67e8f9",
      secondaryHex: "#2563eb",
    },
  },
  {
    id: "ai-agents-automation",
    hashAlias: "business-automation",
    number: "06",
    shortLabel: "AI Agents",
    serviceName: "AI Agents & Automation",
    avatarName: "Nova",
    avatarTitle: "AI Automation Engineer",
    introduction:
      "I build intelligent agents that automate workflows and help businesses operate smarter.",
    description:
      "Autonomous multi-step AI agents and orchestrated workflow pipelines that eliminate repetitive manual tasks across sales, support, and operations.",
    technologies: [
      "AI Agents",
      "Automation",
      "n8n",
      "APIs",
      "Workflow Integration",
    ],
    services: [
      "AI Agents",
      "Business Automation",
      "Workflow Automation",
      "Virtual Assistants",
    ],
    href: "/services/ai-agents-workflow-automation",
    ctaLabel: "Explore AI Agents",
    secondaryLink: {
      href: "/services/ai-integration-api-solutions",
      label: "AI Integrations",
    },
    iconKey: "agents",
    floatingChips: ["Autonomous Agents", "n8n Orchestration", "Zero-Touch Ops"],
    hudMetrics: [
      { label: "Engine", value: "Agents · n8n" },
      { label: "Mode", value: "24/7 Workflows" },
    ],
    avatar: {
      imageSrc: "https://res.cloudinary.com/ulr6iuyv/image/upload/v1796273981/5471e2c7-6e3a-46d4-a644-c9f65216317b.png",
      alt: "Nova, AI Automation Engineer",
      gazeDirection: "left",
      accentHex: "#22d3ee",
      secondaryHex: "#1d4ed8",
    },
  },
  {
    id: "crm-erp-solutions",
    number: "07",
    shortLabel: "CRM & ERP",
    serviceName: "CRM & ERP Solutions",
    avatarName: "Daniel",
    avatarTitle: "Business Systems Specialist",
    introduction:
      "I connect your business operations through intelligent management systems.",
    description:
      "Unified CRM pipelines, ERP modules, and executive dashboards that bring leads, inventory, billing, and operations into a single source of truth.",
    technologies: ["CRM", "ERP", "Business Intelligence", "Integrations"],
    services: [
      "CRM Development",
      "ERP Solutions",
      "Custom Management Systems",
      "Business Automation",
    ],
    href: "/services/crm-development",
    ctaLabel: "Explore CRM & ERP",
    secondaryLink: {
      href: "/services/erp-solutions",
      label: "ERP Solutions",
    },
    iconKey: "crm",
    floatingChips: ["Unified Pipelines", "Live BI Dashboards", "ERP Modules"],
    hudMetrics: [
      { label: "Systems", value: "CRM · ERP · BI" },
      { label: "Visibility", value: "Real-Time Ops" },
    ],
    avatar: {
      imageSrc: "https://res.cloudinary.com/ulr6iuyv/image/upload/v1796273981/aa9bf9fa-d437-4cb8-beba-eb31624aed84.png",
      alt: "Daniel, Business Systems Specialist",
      gazeDirection: "left",
      accentHex: "#38bdf8",
      secondaryHex: "#1e40af",
    },
  },
  {
    id: "saas-development",
    number: "08",
    shortLabel: "SaaS",
    serviceName: "SaaS Development",
    avatarName: "Olivia",
    avatarTitle: "SaaS Product Architect",
    introduction:
      "I transform innovative ideas into scalable subscription-based digital products.",
    description:
      "Multi-tenant cloud software engineered from MVP to scale with automated billing, tenant isolation, analytics, and resilient API infrastructure.",
    technologies: [
      "Multi-Tenant Architecture",
      "Cloud",
      "APIs",
      "Subscription Systems",
    ],
    services: [
      "SaaS Product Development",
      "SaaS Platforms",
      "Subscription Management",
      "Product Scaling",
    ],
    href: "/services/saas-development",
    ctaLabel: "Explore SaaS Development",
    iconKey: "saas",
    floatingChips: ["Multi-Tenant Core", "Billing & Metering", "Scale-Ready"],
    hudMetrics: [
      { label: "Model", value: "Multi-Tenant" },
      { label: "Growth", value: "MVP to Enterprise" },
    ],
    avatar: {
      imageSrc: "https://res.cloudinary.com/ulr6iuyv/image/upload/v1796273981/53954998-896b-4f3f-bd84-c5c5077cf077.png",
      alt: "Olivia, SaaS Product Architect",
      gazeDirection: "left",
      accentHex: "#67e8f9",
      secondaryHex: "#2563eb",
    },
  },
  {
    id: "digital-marketing-seo",
    number: "09",
    shortLabel: "Growth",
    serviceName: "Digital Marketing & SEO",
    avatarName: "Ryan",
    avatarTitle: "Digital Growth Strategist",
    introduction:
      "I help brands grow their visibility, reach the right audience and turn traffic into customers.",
    description:
      "Data-driven technical SEO, paid acquisition campaigns, and conversion analytics built to compound organic visibility and qualified pipeline.",
    technologies: ["SEO", "Google Ads", "Analytics", "Social Media"],
    services: [
      "Search Engine Optimization",
      "Google Ads",
      "PPC",
      "Social Media Marketing",
      "Content Marketing",
    ],
    href: "/services/digital-marketing",
    ctaLabel: "Explore Digital Marketing",
    iconKey: "marketing",
    floatingChips: ["Technical SEO", "Conversion Funnels", "Paid Acquisition"],
    hudMetrics: [
      { label: "Channels", value: "SEO · PPC · Social" },
      { label: "Goal", value: "Qualified Pipeline" },
    ],
    avatar: {
      imageSrc: "https://res.cloudinary.com/ulr6iuyv/image/upload/v1796273971/Neon_Yellow_Futuristic_Robot.png",
      alt: "Ryan, Digital Growth Strategist",
      gazeDirection: "left",
      accentHex: "#38bdf8",
      secondaryHex: "#0369a1",
    },
  },
  {
    id: "cloud-devops",
    number: "10",
    shortLabel: "Cloud",
    serviceName: "Cloud & DevOps",
    avatarName: "Leo",
    avatarTitle: "Cloud Infrastructure Specialist",
    introduction:
      "I build reliable, scalable and secure infrastructure for modern digital businesses.",
    description:
      "Automated CI/CD pipelines, resilient cloud migrations, observability, and hardened server architecture designed for continuous uptime.",
    technologies: [
      "Cloud Infrastructure",
      "CI/CD",
      "Deployment",
      "Server Management",
    ],
    services: [
      "Cloud Migration",
      "DevOps",
      "Infrastructure Management",
      "Deployment & Maintenance",
    ],
    href: "/services/cloud-devops",
    ctaLabel: "Explore Cloud & DevOps",
    iconKey: "cloud",
    floatingChips: ["Zero-Downtime CI/CD", "Hardened Security", "Auto-Scaling"],
    hudMetrics: [
      { label: "Ops", value: "CI/CD · Cloud" },
      { label: "Standard", value: "High Availability" },
    ],
    avatar: {
      imageSrc: "https://res.cloudinary.com/ulr6iuyv/image/upload/v1796273971/Glossy_Green_Futuristic_Robot_Mascot.png",
      alt: "Leo, Cloud Infrastructure Specialist",
      gazeDirection: "left",
      accentHex: "#60a5fa",
      secondaryHex: "#1e3a8a",
    },
  },
];

export const FINAL_CTA_CONTENT = {
  eyebrow: "READY WHEN YOU ARE",
  headline: "Let's Build Something Intelligent.",
  description:
    "From innovative ideas to scalable digital solutions, our team is ready to help your business move forward.",
  primaryCta: "Start Your Project",
  secondaryCta: "Contact RoyalTech",
};
