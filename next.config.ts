import { randomBytes } from 'node:crypto';
import type { NextConfig } from 'next';

// Signs captchas. Made once per build and compiled into the server code, so every copy of the site that the host
// runs shares it. Only src/lib/captcha.ts may read it: using it in a client component would publish it.
process.env.CAPTCHA_BUILD_KEY ??= randomBytes(32).toString('hex');

const nextConfig: NextConfig = {
  env: { CAPTCHA_BUILD_KEY: process.env.CAPTCHA_BUILD_KEY },
  async redirects() {
    return [{ source: '/policies', destination: '/policies/terms', permanent: false }];
  },
};

export default nextConfig;
