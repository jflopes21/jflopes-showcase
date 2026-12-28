import type { CSSProperties, ReactNode } from 'react';
import { cx } from '@/shared/lib';
import type { PanelId } from '../types/panel.type';
import styles from './panel.module.css';

interface PanelProps {
  id: PanelId;
  /** Names the region for screen readers. Usually the id of its title. */
  labelledBy: string;
  background: string;
  color: string;
  className?: string;
  children: ReactNode;
}

/**
 * One screen of the page. It holds still while the next one slides over it.
 * The anchor stays in the flow, so `#links` land right without any script.
 */
export const Panel = ({
  id,
  labelledBy,
  background,
  color,
  className,
  children,
}: PanelProps) => (
  <>
    <div id={id} className={styles.anchor} />
    <section
      data-panel={id}
      aria-labelledby={labelledBy}
      className={cx(styles.panel, id === 'top' && styles.first)}
      style={{ '--bg': background, '--fg': color } as CSSProperties}
    >
      <div className={cx(styles.inner, className)}>{children}</div>
    </section>
  </>
);
