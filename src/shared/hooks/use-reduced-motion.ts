'use client';

import { useSyncExternalStore } from 'react';
import { prefersReducedMotion, REDUCED_MOTION } from '../lib/motion';

const subscribe = (onChange: () => void) => {
  const media = window.matchMedia(REDUCED_MOTION);
  media.addEventListener('change', onChange);

  return () => media.removeEventListener('change', onChange);
};

export const useReducedMotion = (): boolean =>
  useSyncExternalStore(subscribe, prefersReducedMotion, () => false);
