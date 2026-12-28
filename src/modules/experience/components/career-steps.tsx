'use client';

import { useState } from 'react';
import type { RoleId, RoleView } from '../types/role.type';
import styles from './experience.module.css';

/** A staircase: each role is a step, and each step is higher than the last. */
export const CareerSteps = ({ steps }: { steps: RoleView[] }) => {
  const [open, setOpen] = useState<RoleId>('fullstack');

  return (
    <ol className={styles.steps}>
      {steps.map(({ id, company, role, period, summary, points }) => {
        const isOpen = open === id;

        return (
          <li
            key={id}
            className={styles.step}
            data-role={id}
            data-open={isOpen}
          >
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`role-${id}`}
                onClick={() => setOpen(id)}
              >
                <span className={styles.company}>{company}</span>
                <span className={styles.role}>{role}</span>
                <span className={styles.period}>{period}</span>
              </button>
            </h3>
            <div id={`role-${id}`} className={styles.body} hidden={!isOpen}>
              <p>{summary}</p>
              <ul>
                {points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </li>
        );
      })}
    </ol>
  );
};
