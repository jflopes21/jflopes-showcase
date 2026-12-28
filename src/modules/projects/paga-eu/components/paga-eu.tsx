import { Panel } from '@/modules/shell';
import { PagaDemo } from './paga-demo';

export const PagaEu = () => (
  <Panel
    id="paga-eu"
    labelledBy="paga-title"
    background="#ff8cc0"
    color="#2b0a1a"
  >
    <PagaDemo />
  </Panel>
);
