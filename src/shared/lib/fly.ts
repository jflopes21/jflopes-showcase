import { prefersReducedMotion } from './motion';

interface FlyOptions {
  /** Positioned element that holds both ends. */
  stage: HTMLElement;
  from: Element;
  to: Element;
  /** What travels. It is cloned, so it can stay on the page. */
  courier: Element;
  size?: number;
  duration?: number;
}

const centerOf = (element: Element, origin: DOMRect, half: number) => {
  const box = element.getBoundingClientRect();

  return [
    box.left + box.width / 2 - origin.left - half,
    box.top + box.height / 2 - origin.top - half,
  ];
};

/** Sends a small shape from one element to another. Resolves when it lands. */
export const fly = ({
  stage,
  from,
  to,
  courier,
  size = 52,
  duration = 560,
}: FlyOptions): Promise<void> => {
  if (prefersReducedMotion()) return Promise.resolve();

  const origin = stage.getBoundingClientRect();
  const [x0, y0] = centerOf(from, origin, size / 2);
  const [x1, y1] = centerOf(to, origin, size / 2);
  const box = document.createElement('div');

  box.setAttribute('aria-hidden', 'true');
  box.style.cssText = `position:absolute;left:0;top:0;z-index:9;pointer-events:none;width:${size}px;height:${size}px`;
  box.append(courier.cloneNode(true));
  stage.append(box);

  const animation = box.animate(
    [
      { transform: `translate(${x0}px,${y0}px) scale(.3)` },
      {
        transform: `translate(${(x0 + x1) / 2}px,${Math.min(y0, y1) - 70}px) rotate(200deg) scale(1.3)`,
        offset: 0.5,
      },
      { transform: `translate(${x1}px,${y1}px) rotate(360deg) scale(.4)` },
    ],
    { duration, easing: 'cubic-bezier(.45,0,.4,1)' }
  );

  return animation.finished.catch(() => undefined).then(() => box.remove());
};
