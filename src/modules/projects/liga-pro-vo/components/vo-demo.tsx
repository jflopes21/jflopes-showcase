'use client';

import { useTranslations } from 'next-intl';
import { useRef } from 'react';
import { AgentShape } from '@/shared/components';
import { fly } from '@/shared/lib';
import { Caption, ProjectLayout } from '../../components';
import { type CallStep, useReminderCall } from '../hooks/use-reminder-call';
import { FamilyApp } from './family-app';
import { GrandpaPhone } from './grandpa-phone';
import styles from './liga-pro-vo.module.css';

const ON_THE_PHONE: CallStep[] = ['ringing', 'talking'];

export const VoDemo = () => {
  const t = useTranslations('Projects.vo');
  const stageRef = useRef<HTMLDivElement>(null);
  const appRef = useRef<HTMLDivElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);
  const courierRef = useRef<HTMLSpanElement>(null);
  const call = useReminderCall();

  /** The message travels from one device to the other, then the other one reacts. */
  const send = (
    from: HTMLElement | null,
    to: HTMLElement | null,
    then: () => void
  ) => {
    const courier = courierRef.current?.firstElementChild;

    if (!stageRef.current || !from || !to || !courier) return then();

    void fly({ stage: stageRef.current, from, to, courier }).then(then);
  };

  return (
    <ProjectLayout
      project="vo"
      titleId="vo-title"
      extra={<Caption status={t('status')}>{t(`say.${call.step}`)}</Caption>}
    >
      <div
        ref={stageRef}
        className={styles.stage}
        data-focus={ON_THE_PHONE.includes(call.step) ? 'phone' : 'app'}
      >
        <span ref={courierRef} hidden>
          <AgentShape id="interface" onLight />
        </span>
        <div ref={appRef} className={styles.app}>
          <FamilyApp
            step={call.step}
            seconds={call.seconds}
            onRecord={call.record}
            onSave={() => send(appRef.current, phoneRef.current, call.ring)}
            onRestart={call.restart}
          />
        </div>
        <div ref={phoneRef} className={styles.phone}>
          <GrandpaPhone
            step={call.step}
            onAnswer={call.answer}
            onConfirm={() =>
              send(phoneRef.current, appRef.current, call.confirm)
            }
            onPostpone={call.postpone}
          />
        </div>
      </div>
    </ProjectLayout>
  );
};
