import type { MetadataRoute } from "next";

const base = "https://www.royaltechinnovation.co.in";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const routes = [
    "",
    "/about",
    "/services",
    "/services/website-development",
    "/services/mobile-app-development",
    "/services/ui-ux-design",
    "/services/it-consulting",
    "/services/digital-marketing",
    "/services/custom-software-development",
    "/services/ai-chatbots-virtual-assistants",
    "/services/ai-agents-workflow-automation",
    "/services/ai-integration-api-solutions",
    "/services/generative-ai-solutions",
    "/services/ai-powered-business-intelligence",
    "/services/machine-learning-predictive-analytics",
    "/services/crm-development",
    "/services/erp-solutions",
    "/services/saas-development",
    "/services/cloud-devops",
    "/services/ecommerce-development",
    "/services/management-systems",
    "/portfolio",
    "/careers",
    "/process",
    "/gallery",
    "/contact",
    "/privacy",
    "/terms",
  ];

  return routes.map((path) => ({
    url: `${base}${path || "/"}`,
    lastModified: now,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority:
      path === ""
        ? 1
        : path === "/contact" || path === "/services"
          ? 0.9
          : 0.7,
  }));
}
