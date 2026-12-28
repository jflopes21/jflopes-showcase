import { type RefObject, useEffect, useState } from 'react';

const PHONE = '(max-width: 820px)';

const whenIdle = (run: () => void): (() => void) => {
  if ('requestIdleCallback' in window) {
    const id = window.requestIdleCallback(run, { timeout: 2000 });

    return () => window.cancelIdleCallback(id);
  }

  const id = setTimeout(run, 300);

  return () => clearTimeout(id);
};

/**
 * Brings the opening to life after the page is readable: the live 3D scene on
 * computers, the same scene already rendered on phones.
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
    let handle: { dispose: () => void } | null = null;

    const start = async () => {
      try {
        if (window.matchMedia(PHONE).matches) {
          const { createOpeningFrames } = await import(
            '../services/opening-frames'
          );

          if (stopped) return;

          handle = createOpeningFrames({
            stage,
            canvas,
            onReady: () => setLive(true),
          });
          return;
        }

        const { createHeroScene } = await import('../services/hero-scene');

        if (stopped) return;

        handle = createHeroScene({ stage, canvas });
        setLive(true);
      } catch {
        // No WebGL: the still stays, and nothing else depends on the scene.
      }
    };

    const cancelIdle = whenIdle(() => void start());

    return () => {
      stopped = true;
      cancelIdle();
      handle?.dispose();
    };
  }, [stageRef, canvasRef]);

  return live;
};
