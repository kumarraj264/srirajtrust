import type { NextConfig } from "next";

const securityHeaders = [
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  {
    key: "X-Frame-Options",
    value: "SAMEORIGIN",
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(self)",
  },
  {
    key: "Content-Security-Policy",
    value:
      "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https://srirajtrusthospital.com https://i.ytimg.com https://*.googleapis.com https://*.gstatic.com; font-src 'self' data:; frame-src 'self' https://www.youtube.com https://www.google.com; connect-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'self';",
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/services/opthamology",
        destination: "/specialties",
        permanent: true,
      },
      {
        source: "/services/:slug*",
        destination: "/specialties",
        permanent: true,
      },
      {
        source: "/video-gallery",
        destination: "/gallery?tab=videos",
        permanent: true,
      },
      {
        source: "/photo-gallery",
        destination: "/gallery?tab=photos",
        permanent: true,
      },
      {
        source: "/news-gallery",
        destination: "/gallery?tab=news",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
