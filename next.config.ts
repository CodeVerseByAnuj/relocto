import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Admin uploads pass through middleware, which cuts request bodies at
    // 10 MB by default. Testimonial videos can be up to 25 MB (MAX_VIDEO_BYTES).
    middlewareClientMaxBodySize: "30mb",
  },
  images: {
    // CMS-managed image URLs can point anywhere; allow any HTTPS host.
    remotePatterns: [
      { protocol: "https", hostname: "**" },
      { protocol: "http", hostname: "localhost" },
    ],
  },
};

export default nextConfig;
