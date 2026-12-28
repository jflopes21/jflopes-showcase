'use client';

import { useTranslations } from 'next-intl';
import { useId, useRef } from 'react';
import type { DetailedProject } from '../types/project.type';
import styles from './project-detail.module.css';

const STEPS = ['a', 'b', 'c'] as const;
const DECISIONS = ['a', 'b', 'c', 'd'] as const;

interface ProjectDetailProps {
  project: DetailedProject;
  link?: string;
}

/** The longer story, for who wants it. Takes the colours of the project's panel. */
export const ProjectDetail = ({ project, link }: ProjectDetailProps) => {
  const t = useTranslations('Projects');
  const d = useTranslations(`Projects.${project}.detail`);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  return (
    <>
      <button
        type="button"
        className="btn"
        aria-haspopup="dialog"
        onClick={() => dialogRef.current?.showModal()}
      >
        {t('built')}
      </button>
      <dialog
        ref={dialogRef}
        className={styles.dialog}
        aria-labelledby={titleId}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current?.close();
        }}
      >
        <div className={styles.head}>
          <h2 id={titleId}>{d('title')}</h2>
          <button
            type="button"
            className={styles.close}
            onClick={() => dialogRef.current?.close()}
          >
            {t('close')}
          </button>
        </div>
        <div className={styles.body}>
          <section>
            <h3>{t('challenge')}</h3>
            <p>{d('challenge')}</p>
          </section>
          <figure
            className={styles.flow}
            role="img"
            aria-label={d('flowLabel')}
          >
            {STEPS.map((step) => (
              <div key={step} className={styles.node}>
                <b>{d(`flow.${step}.name`)}</b>
                <span>{d(`flow.${step}.note`)}</span>
              </div>
            ))}
          </figure>
          <section>
            <h3>{t('decisions')}</h3>
            <ul className={styles.decisions}>
              {DECISIONS.map((decision) => (
                <li key={decision}>
                  <b>{d(`decisions.${decision}.title`)}</b>{' '}
                  {d(`decisions.${decision}.text`)}
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h3>{t('stack')}</h3>
            <p>{d('stack')}</p>
            {link && (
              <p>
                <a href={link} target="_blank" rel="noopener">
                  {link.replace('https://', '')}
                </a>
              </p>
            )}
            <p className={styles.note}>{d('note')}</p>
          </section>
        </div>
      </dialog>
    </>
  );
};
