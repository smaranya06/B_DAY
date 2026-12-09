import { useCallback, useState } from 'react';
import { BIRTHDAY_CONFIG } from '../models/birthdayConfig';
import { unlockAudioSession } from './audioController';

export function useAuthController() {
  const [unlocked, setUnlocked] = useState(false);
  const [duckMood, setDuckMood] = useState('walking');
  const [burstTrigger, setBurstTrigger] = useState(0);
  const [errorMsg, setErrorMsg] = useState('');

  const verifyPassword = useCallback((rawInput) => {
    unlockAudioSession();

    if (rawInput.trim() === BIRTHDAY_CONFIG.secretPassword) {
      setErrorMsg('');
      setDuckMood('celebrating');
      setBurstTrigger((c) => c + 1);
      setTimeout(() => {
        setUnlocked(true);
      }, 460);
      return true;
    }

    setErrorMsg(BIRTHDAY_CONFIG.wrongPasswordMessage);
    setDuckMood('wrong');
    setTimeout(() => {
      setDuckMood((curr) => (curr === 'wrong' ? 'walking' : curr));
    }, 2200);
    return false;
  }, []);

  const clearError = useCallback(() => {
    setErrorMsg('');
  }, []);

  return {
    unlocked,
    duckMood,
    burstTrigger,
    errorMsg,
    verifyPassword,
    clearError,
  };
}
