export const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

export const prefersReducedMotion = (): boolean =>
  window.matchMedia(REDUCED_MOTION).matches;
