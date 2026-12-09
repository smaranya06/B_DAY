import { useCallback, useEffect, useRef, useState } from 'react';
import { playBlowWindSound, playCakeCelebrationChime } from './audioController';

/**
 * Orchestrates the interactive Cut Cake ceremony:
 *  'closed' -> 'lit' (21 candles light up) -> 'blowing' (wind blows out candles)
 *  -> 'cutting' (knife slices cake) -> 'sliced' (slice separates + celebration)
 */
export function useCakeCeremonyController(archRendererRef) {
  const [phase, setPhase] = useState('closed');
  const timersRef = useRef([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => () => clearTimers(), [clearTimers]);

  const openCake = useCallback(
    (e) => {
      if (e) e.stopPropagation();
      clearTimers();
      archRendererRef.current?.pause();
      playCakeCelebrationChime();
      setPhase('lit');
    },
    [archRendererRef, clearTimers]
  );

  const blowAndCut = useCallback(
    (e) => {
      if (e) e.stopPropagation();
      if (phase !== 'lit') return;

      clearTimers();
      setPhase('blowing');
      playBlowWindSound();

      const t1 = setTimeout(() => {
        setPhase('cutting');
      }, 950);

      const t2 = setTimeout(() => {
        setPhase('sliced');
        playCakeCelebrationChime();
      }, 2250);

      timersRef.current = [t1, t2];
    },
    [clearTimers, phase]
  );

  const replayCake = useCallback(
    (e) => {
      if (e) e.stopPropagation();
      clearTimers();
      playCakeCelebrationChime();
      setPhase('lit');
    },
    [clearTimers]
  );

  const closeCake = useCallback(
    (e) => {
      if (e) e.stopPropagation();
      clearTimers();
      setPhase('closed');
      archRendererRef.current?.resume();
    },
    [archRendererRef, clearTimers]
  );

  return {
    phase,
    isOpen: phase !== 'closed',
    openCake,
    blowAndCut,
    replayCake,
    closeCake,
  };
}
