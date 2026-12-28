import type { AgentId } from '@/shared/lib';

export const STICKERS = 20;

export interface Team {
  id: 't0' | 't1' | 't2';
  badge: AgentId;
  color: string;
  missing: number;
  repeats: number[];
}

/** Made up for this site: no real teams, no players. */
export const TEAMS: Team[] = [
  {
    id: 't0',
    badge: 'review',
    color: '#5fb2ff',
    missing: 13,
    repeats: [4, 18],
  },
  { id: 't1', badge: 'data', color: '#ff9f43', missing: 7, repeats: [2, 11] },
  { id: 't2', badge: 'tests', color: '#ff8fc0', missing: 16, repeats: [9] },
];

/** How many of each sticker. Position 0 is sticker number 1. */
export const startAlbum = ({ missing, repeats }: Team): number[] =>
  Array.from({ length: STICKERS }, (_, index) => {
    const number = index + 1;

    if (number === missing) return 0;

    return repeats.includes(number) ? 2 : 1;
  });

export const missingIn = (counts: number[]): number =>
  counts.filter((count) => count === 0).length;
