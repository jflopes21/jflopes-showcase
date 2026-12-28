import { useLocale, useTranslations } from 'next-intl';
import { AgentShape } from '@/shared/components';

const NotFound = () => {
  const t = useTranslations('NotFound');
  const locale = useLocale();

  return (
    <main className="bg-sky text-ink grid min-h-svh content-center justify-items-start gap-6 px-(--side) [--bg:var(--color-sky)] [--fg:var(--color-ink)]">
      <AgentShape id="data" className="size-20" />
      <h1 className="title">{t('title')}</h1>
      <p className="lead">{t('text')}</p>
      <a className="btn" href={locale === 'en' ? '/' : `/${locale}`}>
        {t('back')}
      </a>
    </main>
  );
};

export default NotFound;
