'use client';

import { useEffect } from 'react';
import { segment } from '@/shared/lib';
import { panelStore } from '../services/panel-store';
import type { PanelId } from '../types/panel.type';

const LIFT_PERCENT = -9;
/** Height of the menu's middle line, where its colour is decided. */
const BAR_MIDDLE = 30;

interface Slot {
  id: PanelId;
  panel: HTMLElement;
  inner: HTMLElement;
  /** Document position where the panel fills the screen. */
  top: number;
  /** Extra height that scrolls by before the panel holds still. */
  extra: number;
  /** Short pause before the next panel comes over it. */
  gap: number;
  color: string;
  background: string;
}

/**
 * One light loop for the whole page: which panel is on, the menu's colour,
 * and the slight lift of a panel while the next one covers it.
 */
export const usePanelScroll = (): void => {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const bar = document.querySelector<HTMLElement>('[data-bar]');
    const probe = document.createElement('div');
    let slots: Slot[] = [];
    let frame = 0;

    probe.style.cssText =
      'position:absolute;top:0;height:100svh;width:0;visibility:hidden';
    document.body.append(probe);

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const height = window.innerHeight;
      let active = slots[0];
      let behindBar = slots[0];

      slots.forEach((slot, index) => {
        if (y >= slot.top - height * 1.5) slot.panel.dataset.near = '';
        if (y >= slot.top - height / 2) active = slot;
        if (y >= slot.top - BAR_MIDDLE) behindBar = slot;

        const next = slots[index + 1];
        const covered = next
          ? segment(y, slot.top + slot.extra + slot.gap, next.top)
          : 0;

        slot.inner.style.transform =
          covered > 0 && !reduced.matches
            ? `translateY(${LIFT_PERCENT * covered}%)`
            : '';
      });

      if (bar && behindBar) {
        const inside = y > behindBar.top + 8 && behindBar.extra > 8;
        bar.style.color = behindBar.color;
        bar.style.backgroundColor = inside ? behindBar.background : '';
      }

      if (active) panelStore.set(active.id);
    };

    const measure = () => {
      const screen = probe.offsetHeight;

      slots = Array.from(
        document.querySelectorAll<HTMLElement>('[data-panel]')
      ).map((panel) => {
        const inner = panel.firstElementChild as HTMLElement;
        const anchor = panel.previousElementSibling as HTMLElement;
        const style = getComputedStyle(panel);
        const extra = Math.max(0, inner.offsetHeight - screen);

        return {
          id: panel.dataset.panel as PanelId,
          panel,
          inner,
          extra,
          top: anchor.offsetTop,
          gap: parseFloat(style.marginBottom) || 0,
          color: style.color,
          background: style.backgroundColor,
        };
      });

      // Written after every read, so the page is laid out only once.
      // A panel taller than the screen scrolls to its end before it sticks.
      slots.forEach(({ panel, extra }) => {
        panel.style.top = `${-extra}px`;
      });

      update();
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    /** Keyboard: a focused control must never sit under the next panel. */
    const reveal = (event: FocusEvent) => {
      const target = event.target as HTMLElement;
      const slot = slots.find(({ panel }) => panel.contains(target));

      if (!slot || !target.matches(':focus-visible')) return;

      const end = slot.top + slot.extra + slot.gap;

      if (window.scrollY >= slot.top - 2 && window.scrollY <= end + 2) return;

      const inside =
        target.getBoundingClientRect().top -
        slot.inner.getBoundingClientRect().top;

      window.scrollTo({
        top: slot.top + Math.min(slot.extra, Math.max(0, inside - 160)),
        behavior: 'instant',
      });
    };

    measure();

    const resize = new ResizeObserver(measure);
    slots.forEach(({ inner }) => resize.observe(inner));
    resize.observe(probe);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    document.addEventListener('focusin', reveal);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      document.removeEventListener('focusin', reveal);
      probe.remove();
    };
  }, []);
};
