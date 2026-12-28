import '@/app/globals.css';

import type { Metadata, Viewport } from 'next';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';
import routing from '@/i18n/routing';
import { anybody, bebas, jakarta, nunito } from '@/shared/lib/fonts';
import { SITE_URL } from '@/shared/lib/site';

interface LocaleLayoutProps {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}

export const generateStaticParams = () =>
  routing.locales.map((locale) => ({ locale }));

export const viewport: Viewport = {
  themeColor: '#a9cdf5',
  viewportFit: 'cover',
};

export const generateMetadata = async ({
  params,
}: LocaleLayoutProps): Promise<Metadata> => {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) return {};

  const t = await getTranslations({ locale, namespace: 'Meta' });
  const path = locale === routing.defaultLocale ? '/' : `/${locale}`;
  const image = {
    url: '/share.png',
    width: 1200,
    height: 630,
    alt: t('imageAlt'),
  };

  return {
    metadataBase: new URL(SITE_URL),
    title: t('title'),
    description: t('description'),
    alternates: {
      canonical: path,
      languages: { en: '/', 'pt-BR': '/pt-br', 'x-default': '/' },
    },
    openGraph: {
      type: 'website',
      url: path,
      siteName: 'João Francisco Lopes',
      title: t('title'),
      description: t('description'),
      locale: locale === 'en' ? 'en_US' : 'pt_BR',
      images: [image],
    },
    twitter: { card: 'summary_large_image', images: [image] },
  };
};

const LocaleLayout = async ({ children, params }: LocaleLayoutProps) => {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) notFound();

  setRequestLocale(locale);

  return (
    <html
      lang={locale === 'en' ? 'en' : 'pt-BR'}
      data-scroll-behavior="smooth"
      className={`${anybody.variable} ${jakarta.variable} ${nunito.variable} ${bebas.variable}`}
    >
      <body>
        <NextIntlClientProvider>{children}</NextIntlClientProvider>
      </body>
    </html>
  );
};

export default LocaleLayout;
