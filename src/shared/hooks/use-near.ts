'use client';

import { type RefObject, useEffect, useState } from 'react';

/** True once the element is about to enter the screen. It never goes back. */
export const useNear = (
  ref: RefObject<Element | null>,
  margin = '100% 0px'
): boolean => {
  const [near, setNear] = useState(false);

  useEffect(() => {
    const element = ref.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;

        observer.disconnect();
        setNear(true);
      },
      { rootMargin: margin }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [ref, margin]);

  return near;
};
