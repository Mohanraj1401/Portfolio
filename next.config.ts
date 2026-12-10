import type { NextConfig } from 'next';

const config: NextConfig = {
  distDir: process.env.MOVIGO_TEST_BUILD === '1' ? '.next-test' : '.next',
  poweredByHeader: false,
  async headers() {
    return [{
      source: '/:path*',
      headers: [
        {key: 'X-Content-Type-Options', value: 'nosniff'},
        {key: 'X-Frame-Options', value: 'DENY'},
        {key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin'},
        {key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()'},
        ...(process.env.NODE_ENV === 'production' ? [{key: 'Strict-Transport-Security', value: 'max-age=31536000'}] : []),
      ],
    }, {
      source: '/resume/:path*',
      headers: [{key: 'Content-Disposition', value: 'attachment'}],
    }];
  },
};
export default config;
