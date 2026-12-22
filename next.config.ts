import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  async redirects() {
    return [{ source: '/policies', destination: '/policies/terms', permanent: false }];
  },
};

export default nextConfig;
