import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  experimental: {
    cpus: 2,
    workerThreads: false,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      { source: "/residential-dryer-vent-cleaning", destination: "/services/residential-dryer-vent-cleaning", permanent: true },
      { source: "/commercial-dryer-vent-cleaning", destination: "/services/commercial-dryer-vent-cleaning", permanent: true },
      { source: "/dryer-vent-inspection", destination: "/services/dryer-vent-inspection", permanent: true },
      { source: "/dryer-vent-repair", destination: "/services/dryer-vent-repair", permanent: true },
      { source: "/dryer-vent-replacement", destination: "/services/dryer-vent-replacement", permanent: true },
      { source: "/dryer-vent-rerouting", destination: "/services/dryer-vent-rerouting", permanent: true },
      { source: "/dryer-vent-booster-fan-cleaning", destination: "/services/dryer-vent-booster-fan-cleaning", permanent: true },
      { source: "/service-areas", destination: "/locations", permanent: true },
      { source: "/dryer-vent-cleaning-tanglewood-tx", destination: "/locations", permanent: true },
      { source: "/dryer-vent-cleaning-galleria-tx", destination: "/locations/galleria-tx", permanent: true },
      { source: "/dryer-vent-cleaning-uptown-tx", destination: "/locations/uptown-tx", permanent: true },
      { source: "/dryer-vent-cleaning-river-oaks-tx", destination: "/locations/river-oaks-tx", permanent: true },
      { source: "/dryer-vent-cleaning-briargrove-tx", destination: "/locations/briargrove-tx", permanent: true },
      { source: "/dryer-vent-cleaning-memorial-tx", destination: "/locations/memorial-tx", permanent: true },
      { source: "/dryer-vent-cleaning-faq", destination: "/faq", permanent: true },
    ];
  },
};

export default nextConfig;
