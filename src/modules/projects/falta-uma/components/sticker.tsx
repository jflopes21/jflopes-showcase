import { useTranslations } from 'next-intl';
import { cx } from '@/shared/lib';
import { useLongPress } from '../hooks/use-long-press';
import styles from './falta-uma.module.css';

interface StickerProps {
  number: number;
  code: string;
  count: number;
  onAdd: (element: HTMLElement) => void;
  onRemove: () => void;
}

export const Sticker = ({
  number,
  code,
  count,
  onAdd,
  onRemove,
}: StickerProps) => {
  const t = useTranslations('Projects.falta');
  const label = String(number).padStart(2, '0');
  const { holding, handlers } = useLongPress({
    onTap: onAdd,
    onHold: onRemove,
  });

  return (
    <button
      type="button"
      className={cx(styles.sticker, holding && styles.holding)}
      data-state={count === 0 ? 'missing' : count === 1 ? 'owned' : 'repeated'}
      aria-label={t('sticker', { code, number: label, count })}
      onContextMenu={(event) => event.preventDefault()}
      onKeyDown={(event) => {
        if (event.key === 'Backspace' || event.key === 'Delete') onRemove();
      }}
      {...handlers}
    >
      <span className={styles.code}>{code}</span>
      <span className={styles.number}>{label}</span>
      {count > 1 && (
        <span key={count} className={styles.extra}>
          +{count - 1}
        </span>
      )}
    </button>
  );
};
