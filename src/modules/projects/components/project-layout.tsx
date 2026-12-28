import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import type { DetailedProject } from '../types/project.type';
import { ProjectDetail } from './project-detail';
import styles from './project-layout.module.css';

interface ProjectLayoutProps {
  project: DetailedProject;
  titleId: string;
  /** Public address, when there is one. */
  link?: { href: string; label: 'openSite' | 'openApp' };
  /** Under the sentence: tabs, a status. */
  extra?: ReactNode;
  /** The product, working. */
  children: ReactNode;
}

export const ProjectLayout = ({
  project,
  titleId,
  link,
  extra,
  children,
}: ProjectLayoutProps) => {
  const t = useTranslations('Projects');

  return (
    <div className={styles.layout}>
      <div className={styles.copy}>
        <div className={styles.top}>
          <h2 id={titleId} className="title">
            {t(`${project}.name`)}
          </h2>
          <p className="lead">{t(`${project}.lead`)}</p>
          {extra}
        </div>
        <div className={styles.actions}>
          <ProjectDetail project={project} link={link?.href} />
          {link && (
            <a
              className="btn btn-line"
              href={link.href}
              target="_blank"
              rel="noopener"
            >
              {t(link.label)}
            </a>
          )}
        </div>
      </div>
      <div className={styles.box} data-lazy>
        {children}
      </div>
    </div>
  );
};
