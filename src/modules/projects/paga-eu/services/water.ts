/** The product's own water: two waves, bubbles and a sway that answers to touch. */
export interface Sea {
  time: number;
  level: number | null;
  levelSpeed: number;
  tilt: number;
  tiltSpeed: number;
  bubbles: Array<{ x: number; y: number; radius: number; speed: number }>;
}

export const createSea = (): Sea => ({
  time: 0,
  level: null,
  levelSpeed: 0,
  tilt: 0,
  tiltSpeed: 0,
  bubbles: Array.from({ length: 16 }, (_, index) => ({
    x: 0.04 + ((index * 0.618) % 1) * 0.92,
    y: (index * 0.294 + 0.13 * (index % 3)) % 1,
    radius: 2 + ((index * 7) % 5) * 1.5,
    speed: 0.035 + (index % 4) * 0.014,
  })),
});

export const push = (sea: Sea, force: number): void => {
  sea.tiltSpeed = Math.max(-1.6, Math.min(1.6, sea.tiltSpeed + force));
};

export const advance = (sea: Sea, target: number, seconds: number): void => {
  sea.level ??= target;
  sea.time += seconds;
  sea.levelSpeed +=
    ((target - sea.level) * 26 - sea.levelSpeed * 5.5) * seconds;
  sea.level += sea.levelSpeed * seconds;
  sea.tiltSpeed += (-sea.tilt * 22 - sea.tiltSpeed * 1.7) * seconds;
  sea.tilt += sea.tiltSpeed * seconds;

  for (const bubble of sea.bubbles) {
    bubble.y = (bubble.y + bubble.speed * seconds * 2) % 1;
  }
};

export const pour = (
  canvas: HTMLCanvasElement,
  sea: Sea,
  color: string
): void => {
  const { clientWidth: width, clientHeight: height } = canvas;
  const context = canvas.getContext('2d');
  const level = Math.max(0, sea.level ?? 0);

  if (!width || !context) return;

  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  const pixelWidth = Math.round(width * ratio);
  const pixelHeight = Math.round(height * ratio);

  if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
    canvas.width = pixelWidth;
    canvas.height = pixelHeight;
  }

  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  context.clearRect(0, 0, width, height);

  if (level <= 0) return;

  const top = height * (1 - Math.min(level, 96) / 100);
  const swell = 9 * (1 + Math.min(Math.abs(sea.tiltSpeed) * 2, 1.6));

  const surface = (x: number, phase: number, frequency: number): number =>
    top +
    Math.sin((x / width) * frequency + phase) * swell +
    Math.sin((x / width) * frequency * 1.9 - phase * 0.7) * swell * 0.35 +
    (x / width - 0.5) * sea.tilt * width * 0.5;

  const layer = (
    phase: number,
    frequency: number,
    offset: number,
    alpha: number
  ) => {
    context.globalAlpha = alpha;
    context.beginPath();
    context.moveTo(0, height);

    for (let x = 0; x <= width + 6; x += 6) {
      context.lineTo(x, surface(x, phase, frequency) + offset);
    }

    context.lineTo(width + 6, height);
    context.fill();
  };

  context.fillStyle = color;
  layer(sea.time * 0.8 + 2, 5, -9, 0.4);
  layer(sea.time * 1.15, 6.2, 0, 1);
  context.fillStyle = '#fff';

  for (const bubble of sea.bubbles) {
    const x = bubble.x * width + Math.sin(sea.time * 1.3 + bubble.x * 20) * 5;
    const waterline = surface(x, sea.time * 1.15, 6.2);
    const y = height - (height - waterline) * bubble.y;
    const depth = y - waterline;

    if (depth < bubble.radius + 2) continue;

    context.globalAlpha = 0.2 * Math.min(1, depth / 40);
    context.beginPath();
    context.arc(x, y, bubble.radius, 0, Math.PI * 2);
    context.fill();
  }

  context.globalAlpha = 1;
};
