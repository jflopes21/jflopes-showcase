'use client';

import { useTranslations } from 'next-intl';
import { type KeyboardEvent, useRef, useState } from 'react';
import { cx } from '@/shared/lib';
import { LINKS } from '@/shared/lib/site';
import { ProjectLayout } from '../../components';
import styles from './beicos-beer.module.css';
import { BrewView } from './brew-view';
import { GameView } from './game-view';
import { LiveBatch } from './live-batch';

const TABS = ['live', 'game', 'brew'] as const;

type Tab = (typeof TABS)[number];

const VIEWS = { live: LiveBatch, game: GameView, brew: BrewView };

export const BeicosDemo = () => {
  const t = useTranslations('Projects.beicos');
  const [tab, setTab] = useState<Tab>('live');
  const tabRefs = useRef<Partial<Record<Tab, HTMLButtonElement | null>>>({});

  const handleKeyDown = (event: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];

    if (!step) return;

    event.preventDefault();
    const next = TABS[(TABS.indexOf(tab) + step + TABS.length) % TABS.length];
    setTab(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <ProjectLayout
      project="beicos"
      titleId="beicos-title"
      link={{ href: LINKS.beicos, label: 'openSite' }}
      extra={
        <div
          className={styles.tabs}
          role="tablist"
          aria-label={t('tabsLabel')}
          onKeyDown={handleKeyDown}
        >
          {TABS.map((id) => (
            <button
              key={id}
              ref={(element) => {
                tabRefs.current[id] = element;
              }}
              id={`beicos-tab-${id}`}
              type="button"
              role="tab"
              aria-controls={`beicos-view-${id}`}
              aria-selected={tab === id}
              tabIndex={tab === id ? 0 : -1}
              onClick={() => setTab(id)}
            >
              {t(`tabs.${id}`)}
            </button>
          ))}
        </div>
      }
    >
      {TABS.map((id) => {
        const View = VIEWS[id];

        return (
          <div
            key={id}
            id={`beicos-view-${id}`}
            role="tabpanel"
            aria-labelledby={`beicos-tab-${id}`}
            className={cx(styles.view, tab === id && styles.shown)}
          >
            <View active={tab === id} />
          </div>
        );
      })}
    </ProjectLayout>
  );
};
