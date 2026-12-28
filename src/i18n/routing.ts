import { defineRouting } from 'next-intl/routing';

/**
 * English is the default and lives at `/`. Portuguese lives at `/pt-br`.
 * No detection on purpose: the shared link always opens the same page.
 */
const routing = defineRouting({
  locales: ['en', 'pt-br'],
  defaultLocale: 'en',
  localePrefix: 'as-needed',
  localeDetection: false,
});

export type Locale = (typeof routing.locales)[number];

export default routing;
