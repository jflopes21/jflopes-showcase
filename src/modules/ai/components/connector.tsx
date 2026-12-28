import { useTranslations } from 'next-intl';
import { Panel } from '@/modules/shell';
import { ConnectorDemo } from './connector-demo';
import styles from './connector.module.css';

export const Connector = () => {
  const t = useTranslations('Ai.mcp');

  return (
    <Panel
      id="ai-connector"
      labelledBy="connector-title"
      background="#4b1d94"
      color="#ffffff"
    >
      <div className={styles.layout}>
        <div className={styles.copy}>
          <h2 id="connector-title" className="title">
            {t('title')}
          </h2>
          <p className="lead">{t('lead')}</p>
          <p>{t('note')}</p>
        </div>
        <ConnectorDemo />
      </div>
    </Panel>
  );
};
