import { useTranslations } from 'next-intl';
import type { CSSProperties } from 'react';
import { PhoneFrame } from '../../components';
import type { CallStep } from '../hooks/use-reminder-call';
import styles from './family-app.module.css';
import { Guarito } from './guarito';

const BARS = [3, 9, 14, 6, 11, 18, 8, 4, 13, 20, 10, 5, 15, 9, 17, 7, 12, 4];
const FORM_STEPS: CallStep[] = ['idle', 'recording', 'recorded'];

interface FamilyAppProps {
  step: CallStep;
  seconds: number;
  onRecord: () => void;
  onSave: () => void;
  onRestart: () => void;
}

/** What the family sees: the reminder, then how the call went. */
export const FamilyApp = ({
  step,
  seconds,
  onRecord,
  onSave,
  onRestart,
}: FamilyAppProps) => {
  const t = useTranslations('Projects.vo');
  const recording = step === 'recording';
  const recorded = step === 'recorded';
  const taken = step === 'confirmed';
  const status = taken ? 'taken' : step === 'later' ? 'later' : 'calling';

  return (
    <div role="group" aria-label={t('app')} className={styles.wrap}>
      <PhoneFrame className={styles.phone}>
        <div className={styles.screen}>
          {FORM_STEPS.includes(step) ? (
            <>
              <p className={styles.title}>{t('newReminder')}</p>
              <div className={styles.fields}>
                <p className={styles.field}>
                  <span>{t('what')}</span>
                  <b>{t('medicine')}</b>
                </p>
                <p className={styles.field}>
                  <span>{t('when')}</span>
                  <b>{t('time')}</b>
                </p>
              </div>
              <p className={styles.label}>{t('message')}</p>
              <div className={styles.recorder} data-step={step}>
                <button
                  type="button"
                  className={styles.round}
                  aria-label={t(recording ? 'stop' : 'record')}
                  onClick={onRecord}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    {recording ? (
                      <rect x="6" y="6" width="12" height="12" rx="2" />
                    ) : (
                      <path d="M12 15a4 4 0 0 0 4-4V6a4 4 0 0 0-8 0v5a4 4 0 0 0 4 4Zm7-4a1 1 0 0 0-2 0 5 5 0 0 1-10 0 1 1 0 0 0-2 0 7 7 0 0 0 6 6.9V21a1 1 0 0 0 2 0v-3.1A7 7 0 0 0 19 11Z" />
                    )}
                  </svg>
                </button>
                <span className={styles.bars} aria-hidden="true">
                  {BARS.map((height, index) => (
                    <i
                      key={index}
                      style={{ '--h': height, '--i': index } as CSSProperties}
                    />
                  ))}
                </span>
                <span className={styles.clock}>0:0{seconds}</span>
              </div>
              <Guarito mood="happy" className={styles.guarito} />
              <button
                type="button"
                className={styles.main}
                disabled={!recorded}
                onClick={onSave}
              >
                {t('save')}
              </button>
            </>
          ) : (
            <>
              <p className={styles.title}>{t('today')}</p>
              <div className={styles.now} data-status={status}>
                <span className={styles.badge} aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    {taken ? (
                      <path d="m5 12.5 4.6 4.6L19 7.5" />
                    ) : (
                      <path d="M6 12h.01M12 12h.01M18 12h.01" />
                    )}
                  </svg>
                </span>
                <p>
                  <b>{t('medicine')}</b>
                  <span>{t(status)}</span>
                </p>
              </div>
              <Guarito
                mood={
                  taken ? 'celebrating' : step === 'later' ? 'worried' : 'happy'
                }
                className={styles.guarito}
              />
              {taken && (
                <button
                  type="button"
                  className={styles.main}
                  onClick={onRestart}
                >
                  {t('again')}
                </button>
              )}
            </>
          )}
        </div>
      </PhoneFrame>
    </div>
  );
};
