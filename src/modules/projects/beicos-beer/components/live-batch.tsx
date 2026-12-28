'use client';

import { useTranslations } from 'next-intl';
import { useEffect, useRef, useState } from 'react';
import { useIsPanelActive } from '@/modules/shell';
import { AgentShape } from '@/shared/components';
import { useNear } from '@/shared/hooks';
import { cx, fly, prefersReducedMotion } from '@/shared/lib';
import { appShot, siteShot, STAGE_AGENTS, STAGES } from '../services/assets';
import styles from './beicos-beer.module.css';
import { ScreenSwap } from './screen-swap';

const FIRST_TAP_MS = 700;

/** One batch: the app moves a stage and the public site follows. */
export const LiveBatch = () => {
  const t = useTranslations('Projects.beicos');
  const onScreen = useIsPanelActive('projects');
  const stageRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const siteRef = useRef<HTMLDivElement>(null);
  const crewRef = useRef<HTMLDivElement>(null);
  const turn = useRef(0);
  const [appStage, setAppStage] = useState(0);
  const [siteStage, setSiteStage] = useState(0);
  const [touched, setTouched] = useState(false);
  const near = useNear(stageRef);
  const last = STAGES.length - 1;

  const moveTo = (stage: number) => {
    const id = ++turn.current;
    const courier = crewRef.current?.children[stage];

    setAppStage(stage);

    if (
      !stageRef.current ||
      !buttonRef.current ||
      !siteRef.current ||
      !courier
    ) {
      setSiteStage(stage);
      return;
    }

    void fly({
      stage: stageRef.current,
      from: buttonRef.current,
      to: siteRef.current,
      courier,
    }).then(() => {
      // A faster tap may already have sent another one.
      if (id === turn.current) setSiteStage(stage);
    });
  };

  // The captures are small; having them ready keeps every tap instant.
  useEffect(() => {
    if (!near) return;

    const narrow = window.innerWidth <= 820;

    STAGES.forEach((_, stage) => {
      new Image().src = appShot(stage);
      new Image().src = siteShot(stage, narrow);
    });
  }, [near]);

  // The first change happens alone, so nobody has to guess what this does.
  useEffect(() => {
    if (!onScreen || touched || prefersReducedMotion()) return;

    const timer = setTimeout(() => {
      setTouched(true);
      moveTo(1);
    }, FIRST_TAP_MS);

    return () => clearTimeout(timer);
  }, [onScreen, touched]);

  return (
    <div ref={stageRef} className={styles.live}>
      <div className={styles.phone}>
        {near && <ScreenSwap src={appShot(appStage)} alt={t('appAlt')} />}
        <button
          ref={buttonRef}
          type="button"
          className={cx(styles.tapzone, appStage > 1 && styles.calm)}
          aria-label={t(appStage === last ? 'restart' : 'next')}
          onClick={() => {
            setTouched(true);
            moveTo(appStage === last ? 0 : appStage + 1);
          }}
        />
      </div>
      <p className={styles.now} aria-live="polite">
        <b>{t(`stages.${STAGES[appStage]}.name`)}</b>
        <span>{t(`stages.${STAGES[appStage]}.note`)}</span>
      </p>
      <div ref={siteRef} className={styles.site}>
        {near && (
          <ScreenSwap
            src={siteShot(siteStage)}
            narrowSrc={siteShot(siteStage, true)}
            alt={t('siteAlt')}
          />
        )}
      </div>
      <div ref={crewRef} className={styles.crew} aria-hidden="true">
        {STAGE_AGENTS.map((agent, stage) => (
          <AgentShape
            key={agent}
            id={agent}
            className={cx(
              styles.marker,
              stage < siteStage && styles.past,
              stage === siteStage && styles.current
            )}
          />
        ))}
      </div>
    </div>
  );
};
