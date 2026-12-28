import type { AgentId } from '@/shared/lib';

/** Real screens of the brewing app, cut into the pieces that each agent brings. */
export const SCREENS = [
  '/projects/beicos/app-0.webp',
  '/projects/beicos/brew.webp',
  '/projects/beicos/stages.webp',
  '/projects/beicos/app-2.webp',
];

interface Piece {
  agent: AgentId;
  /** x, y, width and height, as parts of the screen. */
  cut: [number, number, number, number];
  /** Where the agent rests, beside the screen. */
  home: [number, number];
  /** Which way it comes from. */
  from: [number, number];
}

export const PIECES: Piece[] = [
  {
    agent: 'interface',
    cut: [0, 0, 1, 0.22],
    home: [-0.21, 0.04],
    from: [-0.6, -0.4],
  },
  {
    agent: 'api',
    cut: [0, 0.22, 0.52, 0.3],
    home: [1.2, 0.1],
    from: [0.8, -0.5],
  },
  {
    agent: 'data',
    cut: [0.52, 0.22, 0.48, 0.3],
    home: [-0.23, 0.38],
    from: [-0.8, 0.1],
  },
  {
    agent: 'tests',
    cut: [0, 0.52, 1, 0.3],
    home: [1.21, 0.48],
    from: [0.9, 0.3],
  },
  {
    agent: 'review',
    cut: [0, 0.82, 1, 0.18],
    home: [-0.19, 0.72],
    from: [-0.5, 0.8],
  },
];

const EASE = 'cubic-bezier(.16,1,.3,1)';

/** Every agent flies in with its piece, drops it in place and goes back to rest. */
export const assemble = (screen: HTMLElement): void => {
  const { clientWidth: width, clientHeight: height } = screen;
  const tiles = screen.querySelectorAll<HTMLElement>('[data-tile]');
  const mates = screen.querySelectorAll<HTMLElement>('[data-mate]');

  PIECES.forEach(({ cut, from }, index) => {
    const tile = tiles[index];
    const mate = mates[index];
    const delay = index * 90;
    const dx = from[0] * width;
    const dy = from[1] * height;
    const x = (cut[0] + cut[2] / 2) * width - mate.offsetLeft;
    const y =
      (cut[1] + cut[3] / 2) * height - mate.offsetTop - mate.offsetHeight / 2;

    tile.animate(
      [
        {
          transform: `translate(${dx}px,${dy}px) rotate(${index % 2 ? 24 : -24}deg)`,
          opacity: 0,
        },
        { opacity: 1, offset: 0.25 },
        { transform: 'none', opacity: 1 },
      ],
      { duration: 760, delay, easing: EASE, fill: 'backwards' }
    );
    mate.animate(
      [
        { transform: `translate(${x + dx}px,${y + dy}px)` },
        { transform: `translate(${x}px,${y}px)`, offset: 0.6 },
        { transform: 'none' },
      ],
      {
        duration: 1150,
        delay,
        easing: 'cubic-bezier(.3,.7,.2,1)',
        fill: 'backwards',
      }
    );
  });
};
