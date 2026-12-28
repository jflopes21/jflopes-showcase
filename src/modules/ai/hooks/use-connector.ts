import { useEffect, useState } from 'react';

export type ConnectorState = 'locked' | 'consent' | 'checking' | 'open' | 'cut';

const CHECK_MS = 1100;

/** The path of one question: no key, permission, key checked, answer. */
export const useConnector = () => {
  const [state, setState] = useState<ConnectorState>('locked');

  useEffect(() => {
    if (state !== 'checking') return;

    const timer = setTimeout(() => setState('open'), CHECK_MS);

    return () => clearTimeout(timer);
  }, [state]);

  return {
    state,
    ask: () => setState('consent'),
    allow: () => setState('checking'),
    cut: () => setState('cut'),
  };
};
