import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // skip strict mode
  reactStrictMode: false,
  env: {
    googleAnalyticsId: process.env.NODE_ENV === "production" ? process.env.GA_MEASUREMENT_ID : "",
  },
  // Send old Vercel hosts to the canonical domain (preview URLs are untouched).
  async redirects() {
    return ['portfolio-l3xs.vercel.app', 'joylan-portfolio.vercel.app'].map((host) => ({
      source: '/:path*',
      has: [{ type: 'host' as const, value: host }],
      destination: 'https://joylan.dpdns.org/:path*',
      permanent: true,
    }));
  },
  // Keep preview deployments out of search results.
  async headers() {
    if (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === 'production') return [];
    return [{ source: '/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex' }] }];
  },
};

export default nextConfig;
