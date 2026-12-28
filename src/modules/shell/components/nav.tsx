'use client';

import { useLocale, useTranslations } from 'next-intl';
import { cx } from '@/shared/lib';
import { useActivePanel } from '../hooks/use-active-panel';
import type { PanelId } from '../types/panel.type';
import styles from './nav.module.css';

const PROJECTS: Array<{ id: PanelId; name: string | null }> = [
  { id: 'projects', name: "Beiço's Beer" },
  { id: 'paga-eu', name: 'Paga Eu' },
  { id: 'liga-pro-vo', name: 'Liga pro Vô' },
  { id: 'faltauma', name: 'FaltaUma' },
  { id: 'more-projects', name: null },
];

const SECTIONS: Array<{
  id: PanelId;
  label: 'experience' | 'projects' | 'ai' | 'about' | 'contact';
  covers: PanelId[];
}> = [
  { id: 'experience', label: 'experience', covers: ['experience'] },
  { id: 'projects', label: 'projects', covers: PROJECTS.map(({ id }) => id) },
  { id: 'ai', label: 'ai', covers: ['ai', 'ai-connector'] },
  { id: 'about', label: 'about', covers: ['about'] },
  { id: 'contact', label: 'contact', covers: ['contact'] },
];

export const Nav = () => {
  const t = useTranslations('Nav');
  const locale = useLocale();
  const active = useActivePanel();
  const inProjects = PROJECTS.some(({ id }) => id === active);

  return (
    <header className={styles.bar} data-bar>
      <a className={styles.skip} href="#experience">
        {t('skip')}
      </a>
      <nav className={styles.group} aria-label={t('label')}>
        {SECTIONS.map(({ id, label, covers }) => {
          const on = covers.includes(active);

          return (
            <a
              key={id}
              href={`#${id}`}
              className={cx(styles.link, on && styles.on)}
              aria-current={on ? 'true' : undefined}
            >
              {t(label)}
            </a>
          );
        })}
      </nav>
      <nav
        className={cx(styles.group, styles.projects, inProjects && styles.show)}
        aria-label={t('projectsLabel')}
      >
        {PROJECTS.map(({ id, name }) => (
          <a
            key={id}
            href={`#${id}`}
            className={cx(styles.link, active === id && styles.on)}
            aria-current={active === id ? 'true' : undefined}
          >
            {name ?? t('others')}
          </a>
        ))}
      </nav>
      {/* A plain link: the other language is another page, with its own <html lang>. */}
      <a
        className={cx(styles.link, styles.language)}
        href={locale === 'en' ? '/pt-br' : '/'}
        hrefLang={locale === 'en' ? 'pt-BR' : 'en'}
        lang={locale === 'en' ? 'pt-BR' : 'en'}
        aria-label={`${t('languageShort')}, ${t('language')}`}
      >
        <span className={styles.long}>{t('language')}</span>
        <span className={styles.short}>{t('languageShort')}</span>
      </a>
    </header>
  );
};
