import { useTranslations } from 'next-intl';
import { Panel } from '@/modules/shell';
import { TeamBuild } from './team-build';

export const AgentTeam = () => {
  const t = useTranslations('Ai');

  return (
    <Panel
      id="ai"
      labelledBy="ai-title"
      background="#f3f6fb"
      color="var(--color-ink)"
    >
      <TeamBuild>
        <h2 id="ai-title" className="title">
          {t('title')}
        </h2>
        <p className="lead">{t('lead')}</p>
        <p>{t('gazin')}</p>
      </TeamBuild>
    </Panel>
  );
};
