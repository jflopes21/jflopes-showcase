'use client';

import { useState } from 'react';
import { cx } from '@/shared/lib';
import styles from './beicos-beer.module.css';

interface ScreenSwapProps {
  src: string;
  narrowSrc?: string;
  alt: string;
}

/** Wipes a new capture over the old one, the way a screen repaints. */
export const ScreenSwap = ({ src, narrowSrc, alt }: ScreenSwapProps) => {
  const [shots, setShots] = useState([{ src, narrowSrc }]);

  if (shots[shots.length - 1].src !== src) {
    setShots([shots[shots.length - 1], { src, narrowSrc }]);
  }

  return (
    <div className={styles.picture}>
      {shots.map((shot, index) => (
        <picture key={shot.src}>
          {shot.narrowSrc && (
            <source media="(max-width: 820px)" srcSet={shot.narrowSrc} />
          )}
          <img
            src={shot.src}
            alt={index === shots.length - 1 ? alt : ''}
            className={cx(index > 0 && styles.fresh)}
          />
        </picture>
      ))}
    </div>
  );
};
