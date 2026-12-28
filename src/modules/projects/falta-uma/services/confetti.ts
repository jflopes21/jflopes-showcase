const PIECES = 34;

/** Throws the site's own shapes out of the sticker that completed the team. */
export const celebrate = (
  stage: HTMLElement,
  from: Element,
  shapes: Element[]
): void => {
  if (prefersReducedMotion() || !shapes.length) return;

  const origin = stage.getBoundingClientRect();
  const box = from.getBoundingClientRect();
  const x = box.left + box.width / 2 - origin.left;
  const y = box.top + box.height / 2 - origin.top;

  for (let i = 0; i < PIECES; i++) {
    const piece = document.createElement('div');
    const angle = (i / PIECES) * Math.PI * 2 + Math.random() * 0.3;
    const reach = 120 + Math.random() * origin.width * 0.42;
    const size = 12 + Math.random() * 22;
    const dx = Math.cos(angle) * reach;
    const dy = Math.sin(angle) * reach * 0.7 - 90;

    piece.setAttribute('aria-hidden', 'true');
    piece.style.cssText = `position:absolute;left:${x - size / 2}px;top:${y - size / 2}px;width:${size}px;height:${size}px;z-index:9;pointer-events:none`;
    piece.append(shapes[i % shapes.length].cloneNode(true));
    stage.append(piece);

    piece.animate(
      [
        { transform: 'scale(.2)' },
        {
          transform: `translate(${dx}px,${dy}px) rotate(${Math.random() * 400 - 200}deg)`,
          offset: 0.45,
          easing: 'cubic-bezier(.4,0,.9,.6)',
        },
        {
          transform: `translate(${dx * 1.15}px,${dy + 420}px) rotate(${Math.random() * 900 - 450}deg)`,
          opacity: 0,
        },
      ],
      {
        duration: 1500 + Math.random() * 600,
        easing: 'cubic-bezier(.1,.8,.3,1)',
        fill: 'forwards',
      }
    ).onfinish = () => piece.remove();
  }
};
import { prefersReducedMotion } from '@/shared/lib';
