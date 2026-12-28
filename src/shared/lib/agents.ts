export const AGENT_IDS = [
  'interface',
  'api',
  'data',
  'tests',
  'review',
] as const;

export type AgentId = (typeof AGENT_IDS)[number];

interface AgentLook {
  color: string;
  path: string;
  stroke: number;
}

export const AGENTS: Record<AgentId, AgentLook> = {
  interface: {
    color: '#ffffff',
    path: 'M50 6a44 44 0 1 1 0 88a44 44 0 1 1 0-88Z',
    stroke: 0,
  },
  api: { color: '#ff4a1c', path: 'M14 14H86V86H14Z', stroke: 10 },
  data: { color: '#3d7de0', path: 'M50 8 94 88H6Z', stroke: 8 },
  tests: { color: '#ff8fc0', path: 'M5 74a45 45 0 0 1 90 0Z', stroke: 0 },
  review: {
    color: '#35c4c0',
    path: 'M50 3 65 35 97 50 65 65 50 97 35 65 3 50 35 35Z',
    stroke: 6,
  },
};
