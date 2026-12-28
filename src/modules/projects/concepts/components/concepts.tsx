import { useTranslations } from 'next-intl';
import { Panel } from '@/modules/shell';
import styles from './concepts.module.css';
import { ContractConcept } from './contract-concept';
import { ScheduleConcept } from './schedule-concept';

/** Two smaller projects, told as simple drawings of the idea. */
export const Concepts = () => {
  const t = useTranslations('Projects.concepts');

  return (
    <Panel
      id="more-projects"
      labelledBy="concepts-title"
      background="#fff4d9"
      color="#1c1608"
      className={styles.layout}
    >
      <div className={styles.head}>
        <h2 id="concepts-title" className="title">
          {t('title')}
        </h2>
        <p>{t('note')}</p>
      </div>
      <div className={styles.pair}>
        <article className={styles.half} data-side="kairos">
          <h3>{t('kairos.name')}</h3>
          <p className={styles.lead}>{t('kairos.lead')}</p>
          <ScheduleConcept />
        </article>
        <article className={styles.half} data-side="imobijud">
          <h3>{t('imobijud.name')}</h3>
          <p className={styles.lead}>{t('imobijud.lead')}</p>
          <ContractConcept />
        </article>
      </div>
    </Panel>
  );
};
