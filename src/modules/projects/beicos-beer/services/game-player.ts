import { clamp } from '@/shared/lib';
import { gameFrame } from './assets';

const FRAMES = 76;
export const GAME_WIDTH = 960;
export const GAME_HEIGHT = 540;

export const LEVELS = ['l0', 'l1', 'l2', 'l3', 'l4', 'l5'] as const;
const LEVEL_STARTS = [0.137, 0.237, 0.437, 0.65, 0.88];

export const levelAt = (progress: number): (typeof LEVELS)[number] =>
  LEVELS[LEVEL_STARTS.filter((start) => progress > start).length];

/** Plays the recorded game back and forth. Frames only load after `start`. */
export class GamePlayer {
  private readonly context: CanvasRenderingContext2D | null;
  private readonly frames: HTMLImageElement[] = [];
  private started = false;
  private wanted = 0;
  private drawn = -1;

  constructor(canvas: HTMLCanvasElement) {
    canvas.width = GAME_WIDTH;
    canvas.height = GAME_HEIGHT;
    this.context = canvas.getContext('2d');
  }

  start(): void {
    if (this.started) return;

    this.started = true;

    // A few spread out first, so any point of the walk has something to show.
    for (let i = 0; i < FRAMES; i += 8) this.load(i);
    setTimeout(() => {
      for (let i = 0; i < FRAMES; i++) this.load(i);
    }, 250);
  }

  seek(progress: number): void {
    this.wanted = Math.round(clamp(progress) * (FRAMES - 1));
    this.draw();
  }

  private load(index: number): void {
    if (this.frames[index]) return;

    const image = new Image();
    image.decoding = 'async';
    image.onload = () => this.draw();
    image.src = gameFrame(index);
    this.frames[index] = image;
  }

  private draw(): void {
    let index = this.wanted;

    while (index >= 0 && !this.frames[index]?.naturalWidth) index--;

    if (index < 0 || index === this.drawn) return;

    this.context?.drawImage(this.frames[index], 0, 0, GAME_WIDTH, GAME_HEIGHT);
    this.drawn = index;
  }
}
