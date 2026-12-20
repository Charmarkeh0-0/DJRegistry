import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Self-contained build in .next/standalone (server.js + only the needed node_modules),
  // used by scripts/package-cpanel.sh. `npm run dev` is not affected.
  output: "standalone",
  async redirects() {
    // French is the default language. Browser-language detection can be added later (WS3).
    return [{ source: "/", destination: "/fr", permanent: false }];
  },
};

export default nextConfig;
