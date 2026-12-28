'use client';

import { useTranslations } from 'next-intl';
import { type CSSProperties, useRef, useState } from 'react';
import { AgentShape } from '@/shared/components';
import { AGENT_IDS } from '@/shared/lib';
import { LINKS } from '@/shared/lib/site';
import { Caption, ProjectLayout } from '../../components';
import { missingIn, startAlbum, STICKERS, TEAMS } from '../services/album';
import { celebrate } from '../services/confetti';
import styles from './falta-uma.module.css';
import { Sticker } from './sticker';

type Say = 'start' | 'done' | 'extra' | 'less';

export const FaltaDemo = () => {
  const t = useTranslations('Projects.falta');
  const stageRef = useRef<HTMLDivElement>(null);
  const shapesRef = useRef<HTMLSpanElement>(null);
  const [teamIndex, setTeamIndex] = useState(0);
  const team = TEAMS[teamIndex];
  const [counts, setCounts] = useState(() => startAlbum(team));
  const [say, setSay] = useState<Say>('start');
  const missing = missingIn(counts);
  const name = t(`team.${team.id}`);
  const code = name.slice(0, 3).toUpperCase();

  const change = (index: number, by: 1 | -1): number[] => {
    const next = counts.map((count, position) =>
      position === index ? Math.max(0, count + by) : count
    );
    setCounts(next);

    return next;
  };

  const handleAdd = (index: number, element: HTMLElement) => {
    const completes = missing > 0 && missingIn(change(index, 1)) === 0;

    setSay(completes ? 'done' : missing > 0 ? 'start' : 'less');

    if (completes && stageRef.current && shapesRef.current) {
      celebrate(
        stageRef.current,
        element,
        Array.from(shapesRef.current.children)
      );
      setTimeout(
        () => setSay((current) => (current === 'done' ? 'extra' : current)),
        3200
      );
    }
  };

  const handleRemove = (index: number) => {
    const left = missingIn(change(index, -1));
    setSay(left > 0 ? 'start' : 'less');
  };

  const handleNext = () => {
    const next = (teamIndex + 1) % TEAMS.length;
    setTeamIndex(next);
    setCounts(startAlbum(TEAMS[next]));
    setSay('start');
  };

  return (
    <ProjectLayout
      project="falta"
      titleId="falta-title"
      link={{ href: LINKS.falta, label: 'openApp' }}
      extra={<Caption>{t(`say.${say}`)}</Caption>}
    >
      <div
        ref={stageRef}
        className={styles.stage}
        style={{ '--team': team.color } as CSSProperties}
        data-complete={missing === 0}
      >
        <span ref={shapesRef} hidden>
          {AGENT_IDS.map((id) => (
            <AgentShape key={id} id={id} />
          ))}
        </span>
        <div className={styles.head}>
          <AgentShape id={team.badge} className={styles.badge} />
          <p className={styles.team}>{name}</p>
          <p className={styles.count}>{t('missing', { count: missing })}</p>
          <button
            type="button"
            className={styles.next}
            onClick={handleNext}
            data-ready={missing === 0}
          >
            {t('nextTeam')}
          </button>
        </div>
        <div className={styles.progress} aria-hidden="true">
          <i
            style={{
              transform: `scaleX(${(STICKERS - missing) / STICKERS})`,
            }}
          />
        </div>
        <div key={team.id} className={styles.grid}>
          {counts.map((count, index) => (
            <Sticker
              key={index}
              number={index + 1}
              code={code}
              count={count}
              onAdd={(element) => handleAdd(index, element)}
              onRemove={() => handleRemove(index)}
            />
          ))}
        </div>
      </div>
    </ProjectLayout>
  );
};
