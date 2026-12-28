import { useEffect, useState } from 'react';
import { PURCHASES, spendableAfter } from '../services/share';
import type { ShareType } from '../types/purchase.type';

const NEXT_PURCHASE_MS = 1900;

/** Purchases land one at a time. Each choice brings the next one. */
export const usePurchases = () => {
  const [choices, setChoices] = useState<Array<ShareType | null>>([null]);
  const landed = choices.length - 1;
  const choice = choices[landed];
  const done = choice !== null && landed === PURCHASES.length - 1;

  useEffect(() => {
    if (choice === null || done) return;

    const timer = setTimeout(
      () => setChoices((current) => [...current, null]),
      NEXT_PURCHASE_MS
    );

    return () => clearTimeout(timer);
  }, [choice, done]);

  return {
    purchase: PURCHASES[landed],
    remaining: PURCHASES.length - landed - (choice === null ? 0 : 1),
    choice,
    done,
    spendable: spendableAfter(choices),
    choose: (type: ShareType) =>
      setChoices((current) => [...current.slice(0, -1), type]),
    restart: () => setChoices([null]),
  };
};
