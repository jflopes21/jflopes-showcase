import { prefersReducedMotion } from '@/shared/lib';
import { useEffect, useRef, useState } from 'react';

const DURATION_MS = 600;

/** Runs from the number on screen to the new one. */
export const useCount = (target: number, step = 100): number => {
  const [shown, setShown] = useState(target);
  const shownRef = useRef(target);

  useEffect(() => {
    const from = shownRef.current;

    if (from === target) return;

    const startedAt = performance.now();
    const duration = prefersReducedMotion() ? 0 : DURATION_MS;
    let frame = 0;

    const tick = () => {
      const t = duration
        ? Math.min(1, (performance.now() - startedAt) / duration)
        : 1;
      const eased = 1 - Math.pow(1 - t, 4);
      const value =
        t === 1
          ? target
          : Math.round((from + (target - from) * eased) / step) * step;

      shownRef.current = value;
      setShown(value);

      if (t < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frame);
  }, [target, step]);

  return shown;
};
