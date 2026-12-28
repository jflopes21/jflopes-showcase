'use client';

import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';

const SHOWN_MS = 2000;

export const CopyAddress = ({ address }: { address: string }) => {
  const t = useTranslations('Contact');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;

    const timer = setTimeout(() => setCopied(false), SHOWN_MS);

    return () => clearTimeout(timer);
  }, [copied]);

  return (
    <button
      type="button"
      className="btn btn-line"
      onClick={() => {
        // The address is on screen too, so a refusal costs nothing.
        navigator.clipboard?.writeText(address).then(
          () => setCopied(true),
          () => undefined
        );
      }}
    >
      <span aria-live="polite">{t(copied ? 'copied' : 'copy')}</span>
    </button>
  );
};
