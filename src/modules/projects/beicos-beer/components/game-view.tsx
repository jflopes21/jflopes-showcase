'use client';

import { useTranslations } from 'next-intl';
import { useEffect, useRef, useState } from 'react';
import { useIsPanelActive } from '@/modules/shell';
import { clamp, prefersReducedMotion } from '@/shared/lib';
import { GamePlayer, levelAt } from '../services/game-player';
import styles from './beicos-beer.module.css';

const WALK_MS = 11_000;
const STEPS = 1000;

/** The site's game, recorded. It walks by itself until someone takes over. */
export const GameView = ({ active }: { active: boolean }) => {
  const t = useTranslations('Projects.beicos');
  const onScreen = useIsPanelActive('projects');
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const playerRef = useRef<GamePlayer | null>(null);
  const [progress, setProgress] = useState(0);
  const [walking, setWalking] = useState(true);
  const progressRef = useRef(0);
  const level = t(`levels.${levelAt(progress)}`);

  const seek = (value: number) => {
    progressRef.current = value;
    playerRef.current?.seek(value);
    setProgress(value);
  };

  useEffect(() => {
    if (!active || !canvasRef.current) return;

    playerRef.current ??= new GamePlayer(canvasRef.current);
    playerRef.current.start();
    playerRef.current.seek(progressRef.current);
  }, [active]);

  useEffect(() => {
    if (!active || !onScreen || !walking || prefersReducedMotion()) return;

    let frame = 0;
    let last = performance.now() + 400;

    const step = () => {
      const now = performance.now();
      const next = clamp(
        progressRef.current + Math.max(0, now - last) / WALK_MS
      );

      last = Math.max(last, now);
      seek(next);

      if (next < 1) frame = requestAnimationFrame(step);
    };

    frame = requestAnimationFrame(step);

    return () => cancelAnimationFrame(frame);
  }, [active, onScreen, walking]);

  return (
    <div className={styles.game}>
      <canvas ref={canvasRef} role="img" aria-label={t('gameAlt')} />
      <label>
        <span>{level}</span>
        <input
          type="range"
          min={0}
          max={STEPS}
          value={Math.round(progress * STEPS)}
          aria-label={t('walk')}
          aria-valuetext={level}
          onChange={(event) => {
            setWalking(false);
            seek(Number(event.target.value) / STEPS);
          }}
        />
      </label>
    </div>
  );
};
