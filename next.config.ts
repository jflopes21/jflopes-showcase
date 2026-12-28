import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

const nextConfig: NextConfig = {
  /** Links in the languages the site no longer has keep working, in English. */
  async redirects() {
    return [
      { source: '/:old(es|fr|de|pt-pt)', destination: '/', permanent: true },
      {
        source: '/:old(es|fr|de|pt-pt)/:path+',
        destination: '/:path+',
        permanent: true,
      },
      { source: '/pt/:path*', destination: '/pt-br/:path*', permanent: true },
    ];
  },
};

export default withNextIntl(nextConfig);
