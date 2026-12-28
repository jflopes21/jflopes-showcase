import type { ReactNode } from 'react';
import styles from './caption.module.css';

interface CaptionProps {
  /** What is true about the project, always visible. */
  status?: string;
  /** What just happened in the demo. Read out as it changes. */
  children: ReactNode;
}

export const Caption = ({ status, children }: CaptionProps) => (
  <div className={styles.caption}>
    <p className={styles.say} aria-live="polite">
      {children}
    </p>
    {status && <p className={styles.status}>{status}</p>}
  </div>
);
