import {
  type KeyboardEvent,
  type PointerEvent,
  type RefObject,
  useRef,
  useState,
} from 'react';
import { clamp } from '@/shared/lib';

/** Drags a block along a row of days and snaps it to the nearest one. */
export const useDayDrag = (
  rowRef: RefObject<HTMLElement | null>,
  days: number,
  firstDay: number
) => {
  const [day, setDay] = useState(firstDay);
  const [offset, setOffset] = useState<number | null>(null);
  const start = useRef({ x: 0, day: firstDay });

  const finish = () => setOffset(null);

  return {
    day,
    dragging: offset !== null,
    /** In days, so the block can follow the finger between two of them. */
    position: offset ?? day,
    handlers: {
      onPointerDown: (event: PointerEvent<HTMLElement>) => {
        event.currentTarget.setPointerCapture(event.pointerId);
        start.current = { x: event.clientX, day };
        setOffset(day);
      },
      onPointerMove: (event: PointerEvent<HTMLElement>) => {
        if (offset === null || !rowRef.current) return;

        const width = rowRef.current.clientWidth / days;
        const next = clamp(
          start.current.day + (event.clientX - start.current.x) / width,
          0,
          days - 1
        );

        setOffset(next);
        setDay(Math.round(next));
      },
      onPointerUp: finish,
      onPointerCancel: finish,
      onKeyDown: (event: KeyboardEvent<HTMLElement>) => {
        const step = {
          ArrowRight: 1,
          ArrowUp: 1,
          ArrowLeft: -1,
          ArrowDown: -1,
        }[event.key];

        if (!step) return;

        event.preventDefault();
        setDay((current) => clamp(current + step, 0, days - 1));
      },
    },
  };
};
