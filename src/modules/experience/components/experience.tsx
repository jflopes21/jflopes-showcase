import { useMessages, useTranslations } from 'next-intl';
import { Panel } from '@/modules/shell';
import type { RoleId, RoleView } from '../types/role.type';
import { CareerSteps } from './career-steps';
import styles from './experience.module.css';

const ROLES: RoleId[] = ['intern', 'junior', 'fullstack'];

export const Experience = () => {
  const t = useTranslations('Experience');
  const { roles } = useMessages().Experience;
  const steps: RoleView[] = ROLES.map((id) => ({
    ...roles[id],
    id,
    points: Object.values(roles[id].points),
  }));

  return (
    <Panel
      id="experience"
      labelledBy="experience-title"
      background="var(--color-ink)"
      color="#fff"
      className={styles.layout}
    >
      <div className={styles.head}>
        <h2 id="experience-title" className="title">
          {t('title')}
        </h2>
        <p className="lead">{t('lead')}</p>
      </div>
      <CareerSteps steps={steps} />
    </Panel>
  );
};
