'use client';

import { useSyncExternalStore } from 'react';
import { panelStore } from '../services/panel-store';
import type { PanelId } from '../types/panel.type';

export const useActivePanel = (): PanelId =>
  useSyncExternalStore(panelStore.subscribe, panelStore.get, () => 'top');

export const useIsPanelActive = (id: PanelId): boolean =>
  useActivePanel() === id;
