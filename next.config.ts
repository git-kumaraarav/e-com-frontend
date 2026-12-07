import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    dangerouslyAllowLocalIP:true, 
    unoptimized: true,
    qualities: [10, 40, 75],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i5.walmartimages.com",
        pathname: "/**",
      },
      {
        protocol: "http",
        hostname: "localhost",
        pathname: "/**",
      },
      {
        protocol: "http",
        hostname: "140.245.238.59",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "objectstorage.ap-hyderabad-1.oraclecloud.com",
      },
      { protocol: "https",
        hostname: "**.cdninstagram.com"
      },
    ],
  },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
