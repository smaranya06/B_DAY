import { useCallback, useEffect, useRef, useState } from 'react';
import { BIRTHDAY_CONFIG } from '../models/birthdayConfig';

/**
 * Coordinates 4-section scroll-snap lifecycle:
 *  1. 3D Arch + Walking Duck Hero (pauses WebGL whenever scrolled off-screen)
 *  2. 3-Photo Looping Slideshow (3s per photo)
 *  3. Full-Screen Looping Video (sound ON by default when visible; pauses off-screen)
 *  4. 100-Word Birthday Wish Note + "for us" button
 */
export function useScrollVideoController(archRendererRef) {
  const scrollContainerRef = useRef(null);
  const archSectionRef = useRef(null);
  const gallerySectionRef = useRef(null);
  const videoSectionRef = useRef(null);
  const noteSectionRef = useRef(null);
  const videoRef = useRef(null);

  const [isGalleryVisible, setIsGalleryVisible] = useState(false);
  const [soundOn, setSoundOn] = useState(BIRTHDAY_CONFIG.defaultSoundOn);
  const [isVideoVisible, setIsVideoVisible] = useState(false);
  const [needsTapForAudio, setNeedsTapForAudio] = useState(false);

  const playVideoSafely = useCallback(async (preferSoundOn) => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = !preferSoundOn;
    try {
      await video.play();
      setNeedsTapForAudio(false);
    } catch {
      if (preferSoundOn) {
        video.muted = true;
        setNeedsTapForAudio(true);
        video.play().catch(() => {});
      }
    }
  }, []);

  // Only run Three.js WebGL loop when Section 1 is visible
  useEffect(() => {
    const archEl = archSectionRef.current;
    if (!archEl) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          archRendererRef.current?.resume();
        } else {
          archRendererRef.current?.pause();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(archEl);
    return () => observer.disconnect();
  }, [archRendererRef]);

  // Track Section 2 slideshow visibility
  useEffect(() => {
    const galleryEl = gallerySectionRef.current;
    if (!galleryEl) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsGalleryVisible(entry.isIntersecting);
      },
      { threshold: 0.35 }
    );

    observer.observe(galleryEl);
    return () => observer.disconnect();
  }, []);

  // Only play the video when Section 3 is visible
  useEffect(() => {
    const videoEl = videoSectionRef.current;
    if (!videoEl) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = entry.isIntersecting;
        setIsVideoVisible(visible);

        if (visible) {
          playVideoSafely(soundOn);
        } else {
          videoRef.current?.pause();
        }
      },
      { threshold: 0.45 }
    );

    observer.observe(videoEl);
    return () => observer.disconnect();
  }, [playVideoSafely, soundOn]);

  const toggleSound = useCallback(
    (e) => {
      if (e) e.stopPropagation();
      const video = videoRef.current;

      if (needsTapForAudio) {
        setSoundOn(true);
        setNeedsTapForAudio(false);
        if (video) {
          video.muted = false;
          video.play().catch(() => {});
        }
        return;
      }

      setSoundOn((prev) => {
        const next = !prev;
        if (video) {
          video.muted = !next;
          if (isVideoVisible) video.play().catch(() => {});
        }
        return next;
      });
    },
    [isVideoVisible, needsTapForAudio]
  );

  const scrollToGallery = useCallback((e) => {
    if (e) e.stopPropagation();
    gallerySectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const scrollToVideo = useCallback(
    (e) => {
      if (e) e.stopPropagation();
      videoSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
      if (soundOn) {
        playVideoSafely(true);
      }
    },
    [playVideoSafely, soundOn]
  );

  const scrollToNote = useCallback((e) => {
    if (e) e.stopPropagation();
    noteSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const scrollToTop = useCallback((e) => {
    if (e) e.stopPropagation();
    scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return {
    scrollContainerRef,
    archSectionRef,
    gallerySectionRef,
    videoSectionRef,
    noteSectionRef,
    videoRef,
    isGalleryVisible,
    soundOn,
    needsTapForAudio,
    toggleSound,
    scrollToGallery,
    scrollToVideo,
    scrollToNote,
    scrollToTop,
  };
}
