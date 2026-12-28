import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { Panel } from '@/modules/shell';
import { AgentShape } from '@/shared/components';
import styles from './about.module.css';

const AREAS = ['review', 'interface', 'api', 'data', 'tests'] as const;

export const About = () => {
  const t = useTranslations('About');

  return (
    <Panel
      id="about"
      labelledBy="about-title"
      background="#ffffff"
      color="var(--color-ink)"
      className={styles.layout}
    >
      <div className={styles.story}>
        <h2 id="about-title" className="title">
          {t('title')}
        </h2>
        <p>{t('p1')}</p>
        <p>{t('p2')}</p>
        <p className={styles.education}>{t('education')}</p>
      </div>
      <div className={styles.portrait}>
        <Image
          src="/about/joao.webp"
          alt={t('photoAlt')}
          width={823}
          height={832}
          sizes="(max-width: 820px) 60vw, 32vw"
        />
      </div>
      <dl className={styles.skills}>
        {AREAS.map((area) => (
          <div key={area}>
            <dt>
              <AgentShape id={area} onLight />
              {t(`skills.${area}.name`)}
            </dt>
            <dd>{t(`skills.${area}.list`)}</dd>
          </div>
        ))}
      </dl>
    </Panel>
  );
};
