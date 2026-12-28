import { useTranslations } from 'next-intl';
import { Panel } from '@/modules/shell';
import { HeroScene } from './hero-scene';
import styles from './hero.module.css';

const LAYERS = ['interface', 'api', 'data', 'agents'] as const;

export const Hero = () => {
  const t = useTranslations('Hero');

  return (
    <Panel
      id="top"
      labelledBy="name"
      background="var(--color-sky)"
      color="var(--color-ink)"
      className={styles.hero}
    >
      <HeroScene>
        <div className={styles.intro} data-hero-intro>
          <h1 id="name">
            João
            <br />
            Francisco
          </h1>
          <p>{t('text')}</p>
          <div className={styles.actions}>
            <a className="btn" href="#projects">
              {t('primary')}
            </a>
            <a className="btn btn-line" href="#contact">
              {t('secondary')}
            </a>
          </div>
        </div>
        {LAYERS.map((layer) => (
          <div key={layer} className={styles.call} data-hero-call>
            <b>{t(`layers.${layer}.name`)}</b>
            <span>{t(`layers.${layer}.tech`)}</span>
          </div>
        ))}
      </HeroScene>
    </Panel>
  );
};
