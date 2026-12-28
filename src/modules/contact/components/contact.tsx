import { useTranslations } from 'next-intl';
import { Panel } from '@/modules/shell';
import { LINKS } from '@/shared/lib/site';
import styles from './contact.module.css';
import { CopyAddress } from './copy-address';
import { Crew } from './crew';

export const Contact = () => {
  const t = useTranslations('Contact');

  return (
    <Panel
      id="contact"
      labelledBy="contact-title"
      background="var(--color-sky)"
      color="var(--color-ink)"
      className={styles.layout}
    >
      <h2 id="contact-title">{t('title')}</h2>
      <div className={styles.write}>
        <p className="lead">{t('lead')}</p>
        <a className={styles.address} href={`mailto:${LINKS.email}`}>
          {LINKS.email.split('@')[0]}
          <wbr />@{LINKS.email.split('@')[1]}
        </a>
        <div className={styles.actions}>
          <a className="btn" href={`mailto:${LINKS.email}`}>
            {t('email')}
          </a>
          <CopyAddress address={LINKS.email} />
          <a
            className="btn btn-line"
            href={LINKS.linkedin}
            target="_blank"
            rel="noopener"
          >
            {t('linkedin')}
          </a>
          <a
            className="btn btn-line"
            href={LINKS.github}
            target="_blank"
            rel="noopener"
          >
            {t('github')}
          </a>
        </div>
        <a className={styles.top} href="#top">
          {t('top')}
        </a>
      </div>
      <Crew />
    </Panel>
  );
};
