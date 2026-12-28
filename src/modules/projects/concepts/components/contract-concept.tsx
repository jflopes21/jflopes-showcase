'use client';

import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { AgentShape } from '@/shared/components';
import type { AgentId } from '@/shared/lib';
import styles from './concepts.module.css';

const PARTS: Array<{ id: 'owner' | 'tenant' | 'terms'; shape: AgentId }> = [
  { id: 'owner', shape: 'interface' },
  { id: 'tenant', shape: 'data' },
  { id: 'terms', shape: 'api' },
];

/** Three pieces of information become one document. */
export const ContractConcept = () => {
  const t = useTranslations('Projects.concepts.imobijud');
  const [ready, setReady] = useState(false);

  return (
    <div className={styles.drawing} data-ready={ready}>
      <div className={styles.contract} data-lazy aria-hidden="true">
        <div className={styles.paper}>
          <b>{t('paper')}</b>
          {PARTS.map(({ id }) => (
            <span key={id} />
          ))}
          <em>PDF</em>
        </div>
        {PARTS.map(({ id, shape }) => (
          <p key={id} className={styles.part} data-part={id}>
            <AgentShape id={shape} onLight />
            <span>{t(`parts.${id}`)}</span>
          </p>
        ))}
      </div>
      <button
        type="button"
        className="btn"
        aria-pressed={ready}
        onClick={() => setReady((current) => !current)}
      >
        {t(ready ? 'reset' : 'generate')}
      </button>
    </div>
  );
};
