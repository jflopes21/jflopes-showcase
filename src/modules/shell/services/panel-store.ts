import type { PanelId } from '../types/panel.type';

type Listener = () => void;

/** Which panel is on screen. Small enough not to need a library. */
class PanelStore {
  private active: PanelId = 'top';
  private readonly listeners = new Set<Listener>();

  readonly get = (): PanelId => this.active;

  readonly set = (id: PanelId): void => {
    if (id === this.active) return;

    this.active = id;
    this.listeners.forEach((listener) => listener());
  };

  readonly subscribe = (listener: Listener): (() => void) => {
    this.listeners.add(listener);

    return () => {
      this.listeners.delete(listener);
    };
  };
}

export const panelStore = new PanelStore();
