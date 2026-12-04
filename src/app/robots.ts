import type { MetadataRoute } from "next";

const host = "https://www.royaltechinnovation.co.in";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/dashboard/",
        "/login/",
        "/api/",
      ],
    },
    sitemap: `${host}/sitemap.xml`,
  };
}