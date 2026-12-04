import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Going back to a CRM page seen in the last 30s is instant. Saving anything
    // in the CRM clears this cache, so your own changes always show.
    staleTimes: { dynamic: 30 },
  },
};

export default nextConfig;
