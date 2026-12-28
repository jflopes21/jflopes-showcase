'use client';

import { useLocale, useTranslations } from 'next-intl';
import { useConnector } from '../hooks/use-connector';
import styles from './connector.module.css';

/** Claude on one side, the app on the other, and a door that only the owner opens. */
export const ConnectorDemo = () => {
  const t = useTranslations('Ai.mcp');
  const locale = useLocale();
  const { state, ask, allow, cut } = useConnector();
  const money = (value: number) => `R$\u00a0${value.toLocaleString(locale)}`;
  const canAsk = state === 'locked' || state === 'cut';

  return (
    <div
      className={styles.demo}
      role="group"
      aria-label={t('stateLabel')}
      data-state={state}
    >
      <div className={styles.side}>
        <p className={styles.name}>{t('claude')}</p>
        <button
          type="button"
          className={styles.question}
          onClick={ask}
          disabled={!canAsk}
        >
          {t('ask')}
        </button>
        <p className={styles.reply} aria-live="polite">
          {state === 'open'
            ? t('answer', { amount: money(1240), day: money(103) })
            : state === 'checking'
              ? t('checking')
              : state === 'cut'
                ? t('cutDone')
                : t('closed')}
        </p>
      </div>
      <div className={styles.wire} aria-hidden="true">
        <i />
      </div>
      <div className={styles.app}>
        <p className={styles.name}>{t('app')}</p>
        <div className={styles.room}>
          <p className={styles.inside}>{money(1240)}</p>
          <div className={styles.door}>
            <svg viewBox="0 0 48 48" aria-hidden="true">
              <path
                d="M14 22v-7a10 10 0 0 1 20 0v7"
                fill="none"
                stroke="currentColor"
                strokeWidth="5"
              />
              <rect
                x="8"
                y="21"
                width="32"
                height="24"
                rx="6"
                fill="currentColor"
              />
            </svg>
          </div>
        </div>
        {state === 'open' && (
          <button type="button" className={styles.cut} onClick={cut}>
            {t('cut')}
          </button>
        )}
        {state === 'consent' && (
          <div className={styles.consent}>
            <b>{t('consentTitle')}</b>
            <p>{t('consentText')}</p>
            {/* The next step of what the visitor just asked for. */}
            <button type="button" onClick={allow}>
              {t('allow')}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
