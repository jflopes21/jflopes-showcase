'use client';

import { type ReactNode, useRef } from 'react';
import { useHeroScene } from '../hooks/use-hero-scene';
import styles from './hero.module.css';

/** A still of the 3D scene shows at once; the live one takes over when it is ready. */
export const HeroScene = ({ children }: { children: ReactNode }) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const live = useHeroScene(stageRef, canvasRef);

  return (
    <div ref={stageRef} className={styles.stage} data-live={live || undefined}>
      <picture className={styles.still}>
        <source media="(max-width: 820px)" srcSet="/hero/still-mobile.webp" />
        <img src="/hero/still.webp" alt="" fetchPriority="high" />
      </picture>
      <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />
      {children}
    </div>
  );
};
