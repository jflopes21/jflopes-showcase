'use client';

import { prefersReducedMotion } from '@/shared/lib';
import { useEffect, useRef } from 'react';
import { advance, createSea, pour, push } from '../services/water';
import styles from './paga-eu.module.css';

const MAX_FRAME_SECONDS = 0.04;

interface WaterProps {
  /** 0 to 100. */
  level: number;
  color: string;
}

export const Water = ({ level, color }: WaterProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const seaRef = useRef(createSea());
  const levelRef = useRef(level);

  useEffect(() => {
    push(seaRef.current, (level - levelRef.current) / 22);
    levelRef.current = level;
  }, [level]);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) return;

    const sea = seaRef.current;
    let frame = 0;
    let last = 0;

    const panel = canvas.closest('[data-panel]');

    const draw = () => {
      frame = requestAnimationFrame(draw);

      // Covered by the next panel, it still counts as on screen.
      if (panel?.hasAttribute('data-asleep')) return;

      const now = performance.now();
      const seconds = Math.min((now - last) / 1000, MAX_FRAME_SECONDS);
      last = now;

      if (prefersReducedMotion()) sea.level = levelRef.current;
      else advance(sea, levelRef.current, seconds);

      pour(canvas, sea, color);
    };

    // Off screen it stops, to save battery.
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);

      if (!entry.isIntersecting) return;

      last = performance.now();
      frame = requestAnimationFrame(draw);
    });

    const sway = (event: PointerEvent) => push(sea, event.movementX / 700);
    const card = canvas.parentElement;

    observer.observe(canvas);
    card?.addEventListener('pointermove', sway);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      card?.removeEventListener('pointermove', sway);
    };
  }, [color]);

  return <canvas ref={canvasRef} className={styles.water} aria-hidden="true" />;
};
