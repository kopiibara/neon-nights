import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      new URL("https://i2xi1xpfxnowntvo.public.blob.vercel-storage.com/**"),
    ],
  },
};

export default nextConfig;
