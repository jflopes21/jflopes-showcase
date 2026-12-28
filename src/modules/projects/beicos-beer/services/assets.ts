import type { AgentId } from '@/shared/lib';

const BASE = '/projects/beicos';

export const STAGES = ['s0', 's1', 's2', 's3', 's4'] as const;

/** The agent that carries each stage from the app to the site. */
export const STAGE_AGENTS: AgentId[] = [
  'interface',
  'api',
  'data',
  'tests',
  'review',
];

export const appShot = (stage: number): string => `${BASE}/app-${stage}.webp`;

export const siteShot = (stage: number, narrow = false): string =>
  `${BASE}/tank${narrow ? 'm' : ''}-${stage}.webp`;

export const BREW_SHOT = `${BASE}/brew.webp`;

export const gameFrame = (frame: number): string =>
  `${BASE}/game/${String(frame).padStart(2, '0')}.webp`;
