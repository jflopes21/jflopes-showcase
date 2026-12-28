'use client';

import { useLocale, useTranslations } from 'next-intl';
import { useRef, useState } from 'react';
import { cx, fly } from '@/shared/lib';
import { Caption, PhoneFrame, ProjectLayout } from '../../components';
import { useCount } from '../hooks/use-count';
import { usePurchases } from '../hooks/use-purchases';
import {
  formatMoney,
  levelOf,
  mineOf,
  PEOPLE,
  perDay,
  SHARE_TYPES,
} from '../services/share';
import type { ShareType } from '../types/purchase.type';
import styles from './paga-eu.module.css';
import { Water } from './water';

const WATER_COLOR = '#3ecf8e';

export const PagaDemo = () => {
  const t = useTranslations('Projects.paga');
  const locale = useLocale();
  const stageRef = useRef<HTMLDivElement>(null);
  const amountRef = useRef<HTMLParagraphElement>(null);
  const [person, setPerson] = useState<string>(PEOPLE[0]);
  const [picked, setPicked] = useState<ShareType | null>(null);
  const { purchase, remaining, choice, done, spendable, choose, restart } =
    usePurchases();
  const shown = useCount(spendable);
  const money = (cents: number) => formatMoney(cents, locale);
  const item = t(`items.${purchase.id}`);
  const pressed = choice ?? picked;

  const handlePick = (type: ShareType, button: HTMLButtonElement) => {
    const courier = button.querySelector('i');

    if (pressed || !stageRef.current || !amountRef.current || !courier) return;

    setPicked(type);
    void fly({
      stage: stageRef.current,
      from: courier,
      to: amountRef.current,
      courier,
      size: 40,
    }).then(() => {
      setPicked(null);
      choose(type);
    });
  };

  return (
    <ProjectLayout
      project="paga"
      titleId="paga-title"
      extra={
        <Caption status={t('status')}>
          {done
            ? t('say.done')
            : choice
              ? t(`say.${choice}`, { amount: money(purchase.cents), person })
              : t('say.landed', { item })}
        </Caption>
      }
    >
      <div ref={stageRef} className={styles.stage}>
        <PhoneFrame className={cx(styles.phone, styles.purchase)}>
          <div className={styles.card} data-card="new">
            <p className={styles.heading}>
              {done ? t('done') : t('newCount', { count: remaining || 1 })}
            </p>
            {done ? (
              <>
                <svg
                  className={styles.check}
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="m4 12.5 5.2 5.2L20 7" />
                </svg>
                <button
                  type="button"
                  className={styles.restart}
                  onClick={restart}
                >
                  {t('again')}
                </button>
              </>
            ) : (
              <>
                <i
                  key={purchase.id}
                  className={styles.disc}
                  aria-hidden="true"
                />
                <div className={styles.low}>
                  <p className={styles.item}>{item}</p>
                  <p className={styles.value}>{money(purchase.cents)}</p>
                  <div className={styles.three}>
                    {SHARE_TYPES.map((type) => (
                      <button
                        key={type}
                        type="button"
                        aria-pressed={pressed === type}
                        onClick={(event) =>
                          handlePick(type, event.currentTarget)
                        }
                      >
                        <i className={styles[type]} aria-hidden="true" />
                        <span>
                          {t(type)}
                          <small>{money(mineOf(purchase.cents, type))}</small>
                        </span>
                      </button>
                    ))}
                  </div>
                  <div
                    className={styles.people}
                    role="group"
                    aria-label={t('with')}
                  >
                    {PEOPLE.map((name) => (
                      <button
                        key={name}
                        type="button"
                        aria-pressed={person === name}
                        onClick={() => setPerson(name)}
                      >
                        {name}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        </PhoneFrame>
        <PhoneFrame className={cx(styles.phone, styles.level)}>
          <div className={styles.card} data-card="level">
            <Water level={levelOf(spendable)} color={WATER_COLOR} />
            <p className={styles.heading}>{t('canSpend')}</p>
            <p ref={amountRef} className={styles.amount}>
              <span>R$</span>
              {money(shown).replace('R$\u00a0', '')}
            </p>
            <p className={styles.day}>
              {t('perDay', { amount: money(perDay(shown)) })}
            </p>
          </div>
        </PhoneFrame>
      </div>
    </ProjectLayout>
  );
};
