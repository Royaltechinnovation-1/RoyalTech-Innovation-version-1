import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Hostinger Node.js hosting also injects standalone; setting it here
  // keeps local production builds aligned with deploy.
  output: "standalone",
  allowedDevOrigins: ["127.0.0.1", "localhost"],
  poweredByHeader: false,
  // Hostinger's build server is small: keep webpack's peak memory low.
  experimental: {
    webpackMemoryOptimizations: true,
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/**",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/services/software-development",
        destination: "/services/custom-software-development",
        permanent: true,
      },
      {
        source: "/services/crm",
        destination: "/services/crm-development",
        permanent: true,
      },
      {
        source: "/crm",
        destination: "/services/crm-development",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
      {
        // Long-cache immutable hashed Next assets
        source: "/_next/static/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        // Cache public images/fonts; still revalidate periodically
        source: "/:all*(svg|jpg|jpeg|png|webp|avif|gif|ico|woff|woff2)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=2592000, stale-while-revalidate=86400",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
