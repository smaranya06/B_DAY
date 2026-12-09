import { useCallback, useState } from 'react';
import { BIRTHDAY_CONFIG } from '../models/birthdayConfig';

export function useForUsController() {
  const [modalOpen, setModalOpen] = useState(false);
  const [forUsUnlocked, setForUsUnlocked] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const openModal = useCallback(() => {
    setErrorMsg('');
    setModalOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setErrorMsg('');
    setModalOpen(false);
  }, []);

  const verifyForUsPassword = useCallback((rawInput) => {
    if (rawInput.trim() === BIRTHDAY_CONFIG.forUsPassword) {
      setErrorMsg('');
      setModalOpen(false);
      setForUsUnlocked(true);
      return true;
    }
    setErrorMsg(BIRTHDAY_CONFIG.forUsWrongMessage);
    return false;
  }, []);

  const clearError = useCallback(() => {
    setErrorMsg('');
  }, []);

  const exitForUs = useCallback(() => {
    setForUsUnlocked(false);
  }, []);

  return {
    modalOpen,
    forUsUnlocked,
    errorMsg,
    openModal,
    closeModal,
    verifyForUsPassword,
    clearError,
    exitForUs,
  };
}
