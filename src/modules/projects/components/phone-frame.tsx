import type { ReactNode } from 'react';
import { cx } from '@/shared/lib';
import styles from './phone-frame.module.css';

/** A plain device body, so every demo screen reads as an app. */
export const PhoneFrame = ({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) => (
  <div className={cx(styles.phone, className)}>
    <div className={styles.screen}>{children}</div>
  </div>
);
