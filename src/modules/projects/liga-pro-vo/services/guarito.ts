/** Guarito, the product's maned-wolf mascot. Art from its own generator, 200 by 212. */
export type Mood = 'happy' | 'worried' | 'celebrating';

type Point = readonly [number, number];

const EARS: Record<Mood, readonly [Point, Point]> = {
  happy: [
    [52, 20],
    [148, 20],
  ],
  worried: [
    [40, 30],
    [160, 30],
  ],
  celebrating: [
    [52, 20],
    [148, 20],
  ],
};

const LEFT: [Point, Point] = [
  [36, 96],
  [84, 62],
];
const RIGHT: [Point, Point] = [
  [116, 62],
  [164, 96],
];

const n = (value: number) => value.toFixed(1);

const between = (a: Point, b: Point, t: number): Point => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
];

const ear = (o: Point, i: Point, tip: Point): string => {
  const a = between(o, tip, 0.82);
  const b = between(i, tip, 0.82);

  return (
    `C${n(o[0] + (a[0] - o[0]) * 0.4)} ${n(o[1] + (a[1] - o[1]) * 0.4 - 6)} ${n(a[0])} ${n(a[1])} ${n(a[0])} ${n(a[1])} ` +
    `Q${tip[0]} ${tip[1]} ${n(b[0])} ${n(b[1])} ` +
    `C${n(b[0])} ${n(b[1])} ${n(i[0] + (b[0] - i[0]) * 0.4)} ${n(i[1] + (b[1] - i[1]) * 0.4)} ${i[0]} ${i[1]}`
  );
};

export const bodyPath = (mood: Mood): string => {
  const [left, right] = EARS[mood];

  return (
    `M40 178 C24 156 24 120 ${LEFT[0][0]} ${LEFT[0][1]} ` +
    ear(LEFT[0], LEFT[1], left) +
    ` Q100 52 ${RIGHT[0][0]} ${RIGHT[0][1]} ` +
    ear(RIGHT[0], RIGHT[1], right) +
    ' C176 120 176 156 160 178 C146 202 54 202 40 178 Z'
  );
};

const innerEar = (o: Point, i: Point, tip: Point): string => {
  const m = between(o, i, 0.5);
  const a = between(m, o, 0.45);
  const b = between(m, i, 0.45);
  const t = between(m, tip, 0.72);

  return `M${n(a[0])} ${n(a[1])} Q${n(t[0])} ${n(t[1])} ${n(b[0])} ${n(b[1])} Q${n(m[0])} ${n(m[1] + 6)} ${n(a[0])} ${n(a[1])}Z`;
};

export const innerEarPaths = (mood: Mood): [string, string] => {
  const [left, right] = EARS[mood];

  return [
    innerEar(LEFT[0], LEFT[1], left),
    innerEar(RIGHT[1], RIGHT[0], right),
  ];
};

export const ARMS = [
  'M32 148 Q17 132 17 104',
  'M168 148 Q183 132 183 104',
] as const;
