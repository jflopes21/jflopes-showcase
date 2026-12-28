import { Panel } from '@/modules/shell';
import { FaltaDemo } from './falta-demo';

export const FaltaUma = () => (
  <Panel
    id="faltauma"
    labelledBy="falta-title"
    background="#0a1418"
    color="#d3ff1a"
  >
    <FaltaDemo />
  </Panel>
);
