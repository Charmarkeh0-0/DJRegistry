import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    // French is the default language. Browser-language detection can be added later (WS3).
    return [{ source: "/", destination: "/fr", permanent: false }];
  },
};

export default nextConfig;
