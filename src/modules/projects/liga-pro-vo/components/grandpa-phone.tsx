import { useTranslations } from 'next-intl';
import type { CallStep } from '../hooks/use-reminder-call';
import styles from './grandpa-phone.module.css';

interface GrandpaPhoneProps {
  step: CallStep;
  onAnswer: () => void;
  onConfirm: () => void;
  onPostpone: () => void;
}

/** Any phone will do: no app, no internet, just big keys. */
export const GrandpaPhone = ({
  step,
  onAnswer,
  onConfirm,
  onPostpone,
}: GrandpaPhoneProps) => {
  const t = useTranslations('Projects.vo');
  const ringing = step === 'ringing';
  const talking = step === 'talking';

  return (
    <div
      role="group"
      aria-label={t('phone')}
      className={styles.phone}
      data-step={step}
    >
      <span className={styles.speaker} aria-hidden="true" />
      <div className={styles.display}>
        {ringing && (
          <>
            <b>{t('family')}</b>
            <span>{t('ringing')}</span>
          </>
        )}
        {talking && (
          <>
            <q>{t('voice')}</q>
            <b className={styles.question}>{t('question')}</b>
          </>
        )}
        {step === 'confirmed' && <q>{t('bye')}</q>}
        {!ringing && !talking && step !== 'confirmed' && (
          <b className={styles.clock}>{t('idle')}</b>
        )}
      </div>
      <button
        type="button"
        className={styles.answer}
        disabled={!ringing}
        onClick={onAnswer}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02Z" />
        </svg>
        {t('answer')}
      </button>
      <div className={styles.keys}>
        <button type="button" disabled={!talking} onClick={onConfirm}>
          {t('yes')}
        </button>
        <button type="button" disabled={!talking} onClick={onPostpone}>
          {t('no')}
        </button>
      </div>
      <div className={styles.dots} aria-hidden="true">
        {Array.from({ length: 9 }, (_, index) => (
          <i key={index}>
            {index + 3 > 9 ? ['*', '0', '#'][index - 7] : index + 3}
          </i>
        ))}
      </div>
    </div>
  );
};
