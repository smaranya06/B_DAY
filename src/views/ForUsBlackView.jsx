import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowUp, Heart, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { BIRTHDAY_CONFIG } from '../models/birthdayConfig';

function ForUsVideoSlide({
  src,
  sectionRef,
  isFirst,
  soundOn,
  needsTapForAudio,
  onToggleSound,
  onNeedsTapForAudio,
  onScrollNext,
  onScrollPrev,
  nextLabel,
  label,
}) {
  const videoRef = useRef(null);
  const userPausedRef = useRef(false);
  const [isPaused, setIsPaused] = useState(false);

  const playSafely = useCallback(
    async (preferSound) => {
      const video = videoRef.current;
      if (!video || userPausedRef.current) return;

      video.muted = !preferSound;
      try {
        await video.play();
        onNeedsTapForAudio(false);
        setIsPaused(false);
      } catch {
        if (preferSound) {
          video.muted = true;
          onNeedsTapForAudio(true);
          video.play().catch(() => {});
          setIsPaused(false);
        }
      }
    },
    [onNeedsTapForAudio]
  );

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.muted = !soundOn || needsTapForAudio;
    }
  }, [soundOn, needsTapForAudio]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          playSafely(soundOn);
        } else {
          videoRef.current?.pause();
        }
      },
      { threshold: 0.45 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [playSafely, sectionRef, soundOn]);

  function togglePlayPause(e) {
    if (e) e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;

    if (needsTapForAudio) {
      video.muted = false;
      onNeedsTapForAudio(false);
    }

    if (video.paused) {
      userPausedRef.current = false;
      video.play().catch(() => {});
      setIsPaused(false);
    } else {
      userPausedRef.current = true;
      video.pause();
      setIsPaused(true);
    }
  }

  return (
    <section
      ref={sectionRef}
      className="for-us-video-section"
      onClick={togglePlayPause}
      aria-label={label}
    >
      <video
        ref={videoRef}
        src={src}
        className="for-us-video-player"
        preload={isFirst ? 'auto' : 'metadata'}
        loop
        muted={!soundOn || needsTapForAudio}
        playsInline
      />

      <div className="for-us-controls-bar" onClick={(e) => e.stopPropagation()}>
        {!isFirst && (
          <button type="button" className="video-pill-btn" onClick={onScrollPrev}>
            <ArrowUp size={16} />
            <span>Back Up</span>
          </button>
        )}

        <button type="button" className="video-pill-btn accent" onClick={togglePlayPause}>
          {isPaused ? <Play size={16} /> : <Pause size={16} />}
          <span>{isPaused ? 'Play' : 'Pause'}</span>
        </button>

        <button type="button" className="video-pill-btn" onClick={onToggleSound}>
          {soundOn && !needsTapForAudio ? <Volume2 size={16} /> : <VolumeX size={16} />}
          <span>
            {needsTapForAudio
              ? 'Tap for Sound'
              : soundOn
                ? 'Stop Sound'
                : 'Start Sound'}
          </span>
        </button>

        {onScrollNext && (
          <button type="button" className="video-pill-btn" onClick={onScrollNext}>
            <span>{nextLabel || 'Scroll Down'}</span>
            <ArrowDown size={16} />
          </button>
        )}
      </div>
    </section>
  );
}

export default function ForUsBlackView({ onBack }) {
  const containerRef = useRef(null);
  const firstRef = useRef(null);
  const secondRef = useRef(null);
  const noteRef = useRef(null);

  const [soundOn, setSoundOn] = useState(true);
  const [needsTapForAudio, setNeedsTapForAudio] = useState(false);

  const { forUsLoveNote } = BIRTHDAY_CONFIG;

  function handleToggleSound(e) {
    if (e) e.stopPropagation();
    if (needsTapForAudio) {
      setNeedsTapForAudio(false);
      setSoundOn(true);
      return;
    }
    setSoundOn((prev) => !prev);
  }

  function scrollToSecond(e) {
    if (e) e.stopPropagation();
    secondRef.current?.scrollIntoView({ behavior: 'smooth' });
  }

  function scrollToNote(e) {
    if (e) e.stopPropagation();
    noteRef.current?.scrollIntoView({ behavior: 'smooth' });
  }

  function scrollToFirst(e) {
    if (e) e.stopPropagation();
    containerRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <main className="for-us-black-page" aria-label="For Us Memories">
      <button
        type="button"
        className="for-us-back-btn"
        onClick={(e) => {
          e.stopPropagation();
          onBack();
        }}
      >
        <ArrowLeft size={14} />
        <span>Back</span>
      </button>

      <div ref={containerRef} className="for-us-scroll-container">
        <ForUsVideoSlide
          src={BIRTHDAY_CONFIG.forUsVideoSrc}
          sectionRef={firstRef}
          isFirst
          soundOn={soundOn}
          needsTapForAudio={needsTapForAudio}
          onToggleSound={handleToggleSound}
          onNeedsTapForAudio={setNeedsTapForAudio}
          onScrollNext={scrollToSecond}
          nextLabel="Scroll Down"
          label="For Us Video 1"
        />

        <ForUsVideoSlide
          src={BIRTHDAY_CONFIG.forUsSecondVideoSrc}
          sectionRef={secondRef}
          isFirst={false}
          soundOn={soundOn}
          needsTapForAudio={needsTapForAudio}
          onToggleSound={handleToggleSound}
          onNeedsTapForAudio={setNeedsTapForAudio}
          onScrollPrev={scrollToFirst}
          onScrollNext={scrollToNote}
          nextLabel="Our Note"
          label="For Us Video 2"
        />

        {/* Slide 3: Romantic 3+ Year Love Note & Cute Bengali Rhyme for Puchku */}
        <section
          ref={noteRef}
          className="for-us-note-section"
          aria-label="Romantic Note for Puchku"
        >
          <article className="for-us-note-card">
            <div className="for-us-note-top">
              <span className="for-us-love-badge">
                <Heart size={14} fill="currentColor" />
                <span>{forUsLoveNote.badge}</span>
              </span>
            </div>

            <h2 className="for-us-note-heading">{forUsLoveNote.title}</h2>

            <div className="for-us-note-paragraphs">
              {forUsLoveNote.paragraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </div>

            <div className="for-us-rhyme-box" aria-label="Rabindranath Tagore Bengali love verse for Puchku">
              <div className="for-us-rhyme-tag">{forUsLoveNote.bengaliRhymeTag}</div>
              <div className="for-us-bangla-lines">
                {forUsLoveNote.bengaliRhymeBangla.map((line, idx) => (
                  <p key={idx}>{line}</p>
                ))}
              </div>
            </div>

            <p className="for-us-signoff">{forUsLoveNote.signOff}</p>

            <div className="for-us-note-footer">
              <button type="button" className="video-pill-btn" onClick={scrollToSecond}>
                <ArrowUp size={16} />
                <span>Back to Video</span>
              </button>
              <button type="button" className="video-pill-btn accent" onClick={scrollToFirst}>
                <ArrowUp size={16} />
                <span>Back to Top</span>
              </button>
            </div>
          </article>
        </section>
      </div>
    </main>
  );
}
