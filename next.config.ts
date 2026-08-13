import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  images: {
  remotePatterns: [
    { protocol: "https", hostname: "i.ebayimg.com" },
  ],
},
};

export default nextConfig;
