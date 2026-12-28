'use client';

import { useTranslations } from 'next-intl';
import { type CSSProperties, useRef } from 'react';
import { useDayDrag } from '../hooks/use-day-drag';
import styles from './concepts.module.css';

const DAYS = ['d0', 'd1', 'd2', 'd3'] as const;
const WEDDING = [1, 2];
const FIRST_DAY = 3;

/** One sound system cannot be at two parties. */
export const ScheduleConcept = () => {
  const t = useTranslations('Projects.concepts.kairos');
  const rowRef = useRef<HTMLDivElement>(null);
  const { day, dragging, position, handlers } = useDayDrag(
    rowRef,
    DAYS.length,
    FIRST_DAY
  );
  const conflict = WEDDING.includes(day);

  return (
    <div className={styles.drawing} data-conflict={conflict}>
      <p className={styles.say} aria-live="polite">
        {conflict ? t('conflict') : day === FIRST_DAY ? t('hint') : t('clear')}
      </p>
      <div className={styles.schedule}>
        <div className={styles.days} aria-hidden="true">
          {DAYS.map((id) => (
            <span key={id}>{t(`days.${id}`)}</span>
          ))}
        </div>
        <div ref={rowRef} className={styles.row}>
          <span className={styles.wedding}>{t('wedding')}</span>
          <span
            className={styles.festival}
            role="slider"
            tabIndex={0}
            aria-label={t('slider')}
            aria-valuemin={0}
            aria-valuemax={DAYS.length - 1}
            aria-valuenow={day}
            aria-valuetext={t(`days.${DAYS[day]}`)}
            data-dragging={dragging}
            style={{ '--day': position } as CSSProperties}
            {...handlers}
          >
            {t('festival')}
          </span>
        </div>
        <div className={styles.resource}>
          <svg viewBox="0 0 120 60" aria-hidden="true">
            {[0, 64].map((x) => (
              <g key={x} transform={`translate(${x} 0)`}>
                <rect width="50" height="60" rx="8" fill="currentColor" />
                <circle cx="25" cy="38" r="14" fill="var(--half)" />
                <circle cx="25" cy="38" r="5" fill="currentColor" />
                <circle cx="25" cy="13" r="6" fill="var(--half)" />
              </g>
            ))}
          </svg>
          <span>{t('resource')}</span>
        </div>
      </div>
    </div>
  );
};
