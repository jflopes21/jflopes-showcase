export const clamp = (value: number, min = 0, max = 1): number =>
  Math.min(max, Math.max(min, value));

export const mix = (a: number, b: number, t: number): number => a + (b - a) * t;

/** 0 to 1 while `value` goes from `a` to `b`. */
export const segment = (value: number, a: number, b: number): number =>
  clamp((value - a) / (b - a));

export const easeInOut = (t: number): number =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
