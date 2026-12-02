import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static HTML export to out/ for Turkey-located shared hosting (KVKK: no
  // cross-border transfer of visitor IPs). There is no Node server there, so
  // no API routes, middleware, ISR or server actions — every page must be
  // prerenderable at build time.
  output: "export",
  images: {
    // The Next image optimizer needs a server; files in public/images/ are
    // served exactly as they are, so keep them reasonably sized.
    unoptimized: true,
    qualities: [75, 100],
  },
};

export default nextConfig;
