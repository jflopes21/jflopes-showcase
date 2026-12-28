'use client';

import { AgentShape } from '@/shared/components';
import { AGENT_IDS, prefersReducedMotion } from '@/shared/lib';
import styles from './contact.module.css';

const hop = (shape: Element) => {
  if (prefersReducedMotion() || shape.getAnimations().length) return;

  shape.animate(
    [
      { transform: 'scale(1.12,.84)', offset: 0.15 },
      { transform: 'translateY(-70%) rotate(160deg)', offset: 0.5 },
      { transform: 'rotate(360deg)', offset: 0.85 },
      { transform: 'rotate(360deg) scale(1.1,.88)', offset: 0.92 },
      { transform: 'rotate(360deg)' },
    ],
    { duration: 900, easing: 'cubic-bezier(.3,0,.3,1)' }
  );
};

/** The team from the first screen, waiting for the next job. They hop when touched. */
export const Crew = () => (
  <div className={styles.crew} aria-hidden="true">
    {AGENT_IDS.map((id) => (
      <span
        key={id}
        onPointerEnter={(event) =>
          hop(event.currentTarget.firstElementChild as Element)
        }
      >
        <AgentShape id={id} />
      </span>
    ))}
  </div>
);
