'use client';

import { prefersReducedMotion } from '@/shared/lib';
import { useTranslations } from 'next-intl';
import {
  type CSSProperties,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from 'react';
import { useIsPanelActive } from '@/modules/shell';
import { AgentShape } from '@/shared/components';
import { useNear } from '@/shared/hooks';
import { assemble, PIECES, SCREENS } from '../services/blueprint';
import styles from './agent-team.module.css';

export const TeamBuild = ({ children }: { children: ReactNode }) => {
  const t = useTranslations('Ai');
  const onScreen = useIsPanelActive('ai');
  const screenRef = useRef<HTMLDivElement>(null);
  const near = useNear(screenRef);
  const [build, setBuild] = useState(0);
  const [seen, setSeen] = useState(false);
  const shot = SCREENS[build % SCREENS.length];

  if (onScreen && !seen) setSeen(true);

  useEffect(() => {
    if (seen && screenRef.current && !prefersReducedMotion()) {
      assemble(screenRef.current);
    }
  }, [seen, build]);

  return (
    <div className={styles.layout}>
      <div className={styles.copy}>
        {children}
        <button
          type="button"
          className="btn"
          onClick={() => setBuild((current) => current + 1)}
        >
          {t('again')}
        </button>
      </div>
      <div className={styles.build} data-lazy aria-hidden="true">
        <div ref={screenRef} className={styles.screen}>
          {PIECES.map(({ agent, cut: [x, y, width, height] }) => (
            <div
              key={agent}
              data-tile
              className={styles.tile}
              style={
                {
                  '--x': x,
                  '--y': y,
                  '--w': width,
                  '--h': height,
                  backgroundImage: near ? `url(${shot})` : undefined,
                } as CSSProperties
              }
            />
          ))}
          {PIECES.map(({ agent, home: [x, y] }) => (
            <div
              key={agent}
              data-mate
              className={styles.mate}
              style={{ left: `${x * 100}%`, top: `${y * 100}%` }}
            >
              <AgentShape id={agent} onLight />
              {t(`agents.${agent}`)}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
