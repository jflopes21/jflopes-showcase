import { Panel } from '@/modules/shell';
import { BeicosDemo } from './beicos-demo';

export const BeicosBeer = () => (
  <Panel
    id="projects"
    labelledBy="beicos-title"
    background="var(--color-gold)"
    color="#120d00"
  >
    <BeicosDemo />
  </Panel>
);
