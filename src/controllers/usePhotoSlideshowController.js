import { useEffect, useState } from 'react';

/**
 * Cycles through photos one-by-one in a loop with a configurable delay
 * (3000ms default) whenever the slideshow section is visible on screen.
 */
export function usePhotoSlideshowController(photos, intervalMs, isVisible) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (!isVisible || !photos || photos.length <= 1) return undefined;

    const timerId = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % photos.length);
    }, intervalMs);

    return () => clearInterval(timerId);
  }, [isVisible, photos, intervalMs]);

  return {
    activeIndex,
    setActiveIndex,
  };
}
