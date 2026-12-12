import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // The only image is a small local logo; serve it as-is on Cloudflare.
    unoptimized: true,
  },
};

export default nextConfig;

import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
initOpenNextCloudflareForDev();
