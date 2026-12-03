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
};

export default nextConfig;
