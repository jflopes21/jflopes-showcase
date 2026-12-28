import type { Cents, Purchase, ShareType } from '../types/purchase.type';

/** Made-up month: what is left to spend, out of what there was, and for how long. */
export const MONTH = { left: 124_000, base: 196_000, days: 12 };

export const PEOPLE = ['Bia', 'Léo'] as const;

export const PURCHASES: Purchase[] = [
  { id: 'p0', cents: 9_600 },
  { id: 'p1', cents: 38_400 },
  { id: 'p2', cents: 27_000 },
];

export const SHARE_TYPES: ShareType[] = ['mine', 'split', 'other'];

/** The part that somebody else pays. */
const shareOf = (cents: Cents, type: ShareType): Cents =>
  type === 'other' ? cents : type === 'split' ? Math.round(cents / 2) : 0;

export const mineOf = (cents: Cents, type: ShareType): Cents =>
  cents - shareOf(cents, type);

/** A new purchase counts in full until someone says whose it is. */
export const spendableAfter = (choices: Array<ShareType | null>): Cents =>
  choices.reduce<Cents>(
    (left, type, index) =>
      left - mineOf(PURCHASES[index].cents, type ?? 'mine'),
    MONTH.left
  );

export const levelOf = (cents: Cents): number =>
  Math.max(0, Math.min(100, (cents / MONTH.base) * 100));

export const perDay = (cents: Cents): Cents =>
  Math.floor(cents / MONTH.days / 100) * 100;

export const formatMoney = (cents: Cents, locale: string): string => {
  const digits = cents % 100 === 0 ? 0 : 2;

  return `R$\u00a0${(cents / 100).toLocaleString(locale, {
    minimumFractionDigits: digits,
    maximumFractionDigits: 2,
  })}`;
};
