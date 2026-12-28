import {
  Anybody,
  Bebas_Neue,
  Nunito,
  Plus_Jakarta_Sans,
} from 'next/font/google';

/** The site's voice. The width axis is what makes the titles move. */
export const anybody = Anybody({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-anybody',
});

/* Each product keeps its own typeface. They only download when its demo shows up. */
export const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  preload: false,
  variable: '--font-jakarta',
});

export const nunito = Nunito({
  subsets: ['latin'],
  preload: false,
  variable: '--font-nunito',
});

export const bebas = Bebas_Neue({
  subsets: ['latin'],
  weight: '400',
  preload: false,
  variable: '--font-bebas',
});
