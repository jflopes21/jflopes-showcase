import { clamp, easeInOut, mix, segment } from '@/shared/lib';

interface OpeningFramesOptions {
  stage: HTMLElement;
  canvas: HTMLCanvasElement;
  onReady: () => void;
}

export interface OpeningFramesHandle {
  dispose: () => void;
}

const FRAME_COUNT = 24;
const WIDTH = 900;
const HEIGHT = 1461;
/** Moves the open phone down, clear of the words above it. */
const DROP_PERCENT = 4;
/** Share of the road where the phone finishes opening. */
const OPEN_END = 0.75;

const frameUrl = (index: number) =>
  `/hero/opening/${String(index).padStart(2, '0')}.webp`;

const loadFrame = async (index: number): Promise<ImageBitmap> => {
  const response = await fetch(frameUrl(index));

  if (!response.ok) throw new Error(`Frame ${index} is missing`);

  // Decoded away from the main thread, so scrolling never waits for it.
  return createImageBitmap(await response.blob());
};

/**
 * The same opening as the 3D scene, already rendered. Phones only swap pictures,
 * so the first touch scrolls at once.
 */
export const createOpeningFrames = ({
  stage,
  canvas,
  onReady,
}: OpeningFramesOptions): OpeningFramesHandle => {
  const context = canvas.getContext('2d');
  const panel = stage.closest('section');
  const intro = stage.querySelector<HTMLElement>('[data-hero-intro]');
  const calls = Array.from(
    stage.querySelectorAll<HTMLElement>('[data-hero-call]')
  );
  let frames: ImageBitmap[] = [];
  let stopped = false;
  let road = 1;
  let progress = 0;
  let shown = -1;
  let request = 0;

  canvas.width = WIDTH;
  canvas.height = HEIGHT;

  const paint = () => {
    const last = frames.length - 1;
    const index = Math.round(clamp(progress / OPEN_END) * last);

    if (index !== shown && context && last > 0) {
      shown = index;
      context.clearRect(0, 0, WIDTH, HEIGHT);
      context.drawImage(frames[index], 0, 0, WIDTH, HEIGHT);
    }

    const drop = segment(progress, 0.2, OPEN_END) * DROP_PERCENT;
    canvas.style.transform = `translateY(${drop}%)`;

    if (intro) {
      const out = segment(progress, 0.08, 0.34);
      intro.style.opacity = String(1 - out);
      intro.style.transform = out
        ? `scale(${mix(1, 1.12, easeInOut(out))})`
        : '';
      intro.style.visibility = progress > 0.35 ? 'hidden' : '';
    }

    const visibility = String(segment(progress, 0.5, 0.75));

    calls.forEach((call) => {
      call.style.opacity = visibility;
    });
  };

  const step = () => {
    request = 0;
    const target = clamp(window.scrollY / road);

    progress += (target - progress) * 0.35;
    if (Math.abs(target - progress) < 0.002) progress = target;

    paint();

    // It rests when the picture has caught up with the finger.
    if (progress !== target) request = requestAnimationFrame(step);
  };

  const wake = () => {
    if (!request) request = requestAnimationFrame(step);
  };

  const measure = () => {
    const { clientWidth, clientHeight } = stage;
    road = parseFloat(getComputedStyle(panel ?? stage).marginBottom) || 1;

    calls.forEach((call, index) => {
      const right = index === 1 || index === 2;
      const below = index === 1 || index === 3;
      const x = clientWidth * (right ? 0.55 : 0.06);
      const y = clientHeight * (below ? 0.8 : 0.1);
      call.style.transform = `translate(${x}px,${y}px)`;
    });

    wake();
  };

  const observer = new ResizeObserver(measure);
  observer.observe(stage);
  window.addEventListener('scroll', wake, { passive: true });

  void Promise.all(Array.from({ length: FRAME_COUNT }, (_, i) => loadFrame(i)))
    .then((loaded) => {
      if (stopped) {
        loaded.forEach((frame) => frame.close());
        return;
      }

      frames = loaded;
      paint();
      onReady();
    })
    .catch(() => undefined); // The still stays, and the words still move.

  return {
    dispose: () => {
      stopped = true;
      cancelAnimationFrame(request);
      observer.disconnect();
      window.removeEventListener('scroll', wake);
      frames.forEach((frame) => frame.close());
    },
  };
};
