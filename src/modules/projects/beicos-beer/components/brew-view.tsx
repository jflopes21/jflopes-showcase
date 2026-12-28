import { useTranslations } from 'next-intl';
import { BREW_SHOT } from '../services/assets';
import styles from './beicos-beer.module.css';

export const BrewView = () => {
  const t = useTranslations('Projects.beicos');

  return (
    // eslint-disable-next-line @next/next/no-img-element -- already sized and compressed
    <img
      className={styles.brew}
      src={BREW_SHOT}
      alt={t('brewAlt')}
      width={780}
      height={1688}
      loading="lazy"
    />
  );
};
