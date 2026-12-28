import { useEffect, useState } from 'react';

export type CallStep =
  | 'idle'
  | 'recording'
  | 'recorded'
  | 'ringing'
  | 'talking'
  | 'confirmed'
  | 'later';

const LONGEST_TAKE_SECONDS = 6;
const CALL_AGAIN_MS = 2600;

/** The whole life of one reminder, from the recording to the answer. */
export const useReminderCall = () => {
  const [step, setStep] = useState<CallStep>('idle');
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (step === 'later') {
      const timer = setTimeout(() => setStep('ringing'), CALL_AGAIN_MS);

      return () => clearTimeout(timer);
    }

    if (step !== 'recording') return;

    const timer = setInterval(
      () =>
        setSeconds((current) => Math.min(current + 1, LONGEST_TAKE_SECONDS)),
      1000
    );
    const limit = setTimeout(
      () => setStep('recorded'),
      LONGEST_TAKE_SECONDS * 1000
    );

    return () => {
      clearInterval(timer);
      clearTimeout(limit);
    };
  }, [step]);

  return {
    step,
    seconds,
    record: () => {
      if (step === 'recording') {
        setSeconds((current) => Math.max(1, current));
        setStep('recorded');
        return;
      }

      setSeconds(0);
      setStep('recording');
    },
    ring: () => setStep('ringing'),
    answer: () => setStep('talking'),
    confirm: () => setStep('confirmed'),
    postpone: () => setStep('later'),
    restart: () => {
      setSeconds(0);
      setStep('idle');
    },
  };
};
