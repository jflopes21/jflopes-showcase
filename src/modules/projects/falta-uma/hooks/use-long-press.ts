import {
  type MouseEvent,
  type PointerEvent,
  useEffect,
  useRef,
  useState,
} from 'react';

const HOLD_MS = 400;
const SCROLL_TOLERANCE = 10;

interface LongPressOptions {
  onTap: (element: HTMLElement) => void;
  onHold: () => void;
}

/** Tap adds, hold removes, and a finger that scrolls does neither. */
export const useLongPress = ({ onTap, onHold }: LongPressOptions) => {
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const start = useRef({ x: 0, y: 0 });
  const handled = useRef(false);
  const [holding, setHolding] = useState(false);

  useEffect(() => () => clearTimeout(timer.current), []);

  const cancel = () => {
    clearTimeout(timer.current);
    setHolding(false);
  };

  return {
    holding,
    handlers: {
      onPointerDown: (event: PointerEvent) => {
        if (event.button !== 0) return;

        handled.current = false;
        start.current = { x: event.clientX, y: event.clientY };
        setHolding(true);
        clearTimeout(timer.current);
        timer.current = setTimeout(() => {
          handled.current = true;
          setHolding(false);
          onHold();
        }, HOLD_MS);
      },
      onPointerMove: (event: PointerEvent) => {
        const moved = Math.hypot(
          event.clientX - start.current.x,
          event.clientY - start.current.y
        );

        if (moved > SCROLL_TOLERANCE) cancel();
      },
      onPointerUp: cancel,
      onPointerLeave: cancel,
      onPointerCancel: cancel,
      // Also fires for Enter and Space, so the keyboard adds too.
      onClick: (event: MouseEvent<HTMLElement>) => {
        if (handled.current) {
          handled.current = false;
          return;
        }

        onTap(event.currentTarget);
      },
    },
  };
};
