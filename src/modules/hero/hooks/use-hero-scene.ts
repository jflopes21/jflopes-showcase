import { type RefObject, useEffect, useState } from 'react';
import type { HeroSceneHandle } from '../services/hero-scene';

const PHONE = '(max-width: 820px)';
const WAKE_EVENTS = ['pointerdown', 'touchstart', 'scroll', 'keydown'] as const;

const whenIdle = (run: () => void): (() => void) => {
  if ('requestIdleCallback' in window) {
    const id = window.requestIdleCallback(run, { timeout: 2000 });

    return () => window.cancelIdleCallback(id);
  }

  const id = setTimeout(run, 300);

  return () => clearTimeout(id);
};

/**
 * Loads the 3D scene after the page is readable. Phones wait for the first touch or
 * scroll, which saves data, battery and time.
 */
export const useHeroScene = (
  stageRef: RefObject<HTMLDivElement | null>,
  canvasRef: RefObject<HTMLCanvasElement | null>
): boolean => {
  const [live, setLive] = useState(false);

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;

    if (!stage || !canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let stopped = false;
    let handle: HeroSceneHandle | null = null;
    let loading = false;
    let cancelIdle = () => {};

    const start = async () => {
      if (stopped || loading) return;

      loading = true;

      try {
        const { createHeroScene } = await import('../services/hero-scene');

        if (stopped) return;

        handle = createHeroScene({ stage, canvas });
        setLive(true);
      } catch {
        // No WebGL: the still stays, and nothing else depends on the scene.
      }
    };

    const wake = () => {
      WAKE_EVENTS.forEach((name) => window.removeEventListener(name, wake));
      void start();
    };

    WAKE_EVENTS.forEach((name) =>
      window.addEventListener(name, wake, { passive: true })
    );

    if (!window.matchMedia(PHONE).matches || window.scrollY > 0) {
      cancelIdle = whenIdle(() => void start());
    }

    return () => {
      stopped = true;
      cancelIdle();
      WAKE_EVENTS.forEach((name) => window.removeEventListener(name, wake));
      handle?.dispose();
    };
  }, [stageRef, canvasRef]);

  return live;
};
