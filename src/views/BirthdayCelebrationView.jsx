import { useEffect, useRef } from 'react';
import { ArrowDown, ArrowUp, CakeSlice, Lock, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { BIRTHDAY_CONFIG } from '../models/birthdayConfig';
import { playPopperBlastSound } from '../controllers/audioController';
import { useScrollVideoController } from '../controllers/useScrollVideoController';
import { usePhotoSlideshowController } from '../controllers/usePhotoSlideshowController';
import { useCakeCeremonyController } from '../controllers/useCakeCeremonyController';
import { createArchSceneRenderer } from '../renderers/ArchSceneRenderer';
import ForUsPasswordModal from './ForUsPasswordModal';
import CakeCeremonyModal from './CakeCeremonyModal';

export default function BirthdayCelebrationView({ forUs }) {
  const mountRef = useRef(null);
  const archRendererRef = useRef(null);

  const {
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
  } = useScrollVideoController(archRendererRef);

  const { activeIndex, setActiveIndex } = usePhotoSlideshowController(
    BIRTHDAY_CONFIG.galleryPhotos,
    BIRTHDAY_CONFIG.galleryIntervalMs,
    isGalleryVisible
  );

  const cakeCeremony = useCakeCeremonyController(archRendererRef);

  useEffect(() => {
    if (!mountRef.current) return undefined;
    const instance = createArchSceneRenderer(mountRef.current, {
      onPopperBlast: playPopperBlastSound,
    });
    archRendererRef.current = instance;
    return () => {
      instance.dispose();
      archRendererRef.current = null;
    };
  }, []);

  return (
    <div ref={scrollContainerRef} className="birthday-scroll-container">
      {/* Section 1: 3D Gold Balloon Arch, Neon Title, 21 Marquee, Walking White Duck & Party Poppers */}
      <section
        ref={archSectionRef}
        className="arch-hero-section"
        onClick={() => archRendererRef.current?.triggerPopper()}
        aria-label={`${BIRTHDAY_CONFIG.headlineScript} ${BIRTHDAY_CONFIG.recipientName} ${BIRTHDAY_CONFIG.milestoneAge}`}
      >
        <div ref={mountRef} className="arch-3d-canvas" />

        <header
          className="neon-birthday-banner"
          aria-label={`${BIRTHDAY_CONFIG.headlineScript} ${BIRTHDAY_CONFIG.recipientName}`}
        >
          <span className="neon-script-line">{BIRTHDAY_CONFIG.headlineScript}</span>
          <span className="neon-name-line">{BIRTHDAY_CONFIG.recipientName}</span>
        </header>

        <div className="hero-bottom-controls">
          <button
            type="button"
            className="cut-cake-pill"
            onClick={cakeCeremony.openCake}
          >
            <CakeSlice size={16} />
            <span>Cut Cake</span>
          </button>

          <button type="button" className="scroll-down-pill" onClick={scrollToGallery}>
            <span>Scroll Down</span>
            <ArrowDown size={16} />
          </button>
        </div>

        {cakeCeremony.isOpen && (
          <CakeCeremonyModal
            phase={cakeCeremony.phase}
            onBlowAndCut={cakeCeremony.blowAndCut}
            onReplay={cakeCeremony.replayCake}
            onClose={cakeCeremony.closeCake}
          />
        )}
      </section>

      {/* Section 2: Full-Screen 4-Photo Looping Slideshow (3s per photo) */}
      <section
        ref={gallerySectionRef}
        className="gallery-full-section"
        aria-label="Birthday Photo Memories"
      >
        <div className="gallery-stage">
          {BIRTHDAY_CONFIG.galleryPhotos.map((src, idx) => (
            <div
              key={src}
              className={`gallery-slide ${idx === activeIndex ? 'is-active' : ''}`}
              aria-hidden={idx !== activeIndex}
            >
              <div
                className="gallery-ambient-bg"
                style={{ backgroundImage: `url(${src})` }}
                aria-hidden="true"
              />
              <img
                src={src}
                alt={`Birthday memory ${idx + 1}`}
                className="gallery-photo"
                loading="eager"
              />
            </div>
          ))}
        </div>

        <div className="gallery-bottom-bar">
          <div className="gallery-dots" role="tablist" aria-label="Photo slides">
            {BIRTHDAY_CONFIG.galleryPhotos.map((_, idx) => (
              <button
                key={idx}
                type="button"
                className={`gallery-dot ${idx === activeIndex ? 'active' : ''}`}
                onClick={() => setActiveIndex(idx)}
                aria-label={`Show photo ${idx + 1}`}
                aria-selected={idx === activeIndex}
              />
            ))}
          </div>

          <div className="gallery-nav-row">
            <button type="button" className="video-pill-btn" onClick={scrollToTop}>
              <ArrowUp size={16} />
              <span>Back Up</span>
            </button>
            <button type="button" className="video-pill-btn accent" onClick={scrollToVideo}>
              <span>Scroll Down for Video</span>
              <ArrowDown size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* Section 3: Single-decoder Full-Screen Looping Birthday Video (Sound ON by default) */}
      <section
        ref={videoSectionRef}
        className="video-full-section"
        onClick={toggleSound}
        aria-label={`${BIRTHDAY_CONFIG.recipientName} Birthday Video`}
      >
        <video
          ref={videoRef}
          src={BIRTHDAY_CONFIG.videoSrc}
          className="video-main-player"
          preload="metadata"
          loop
          muted={!soundOn}
          playsInline
        />

        <div className="video-controls-bar">
          <button type="button" className="video-pill-btn" onClick={scrollToGallery}>
            <ArrowUp size={16} />
            <span>Back to Photos</span>
          </button>

          <button type="button" className="video-pill-btn accent" onClick={toggleSound}>
            {soundOn && !needsTapForAudio ? <Volume2 size={16} /> : <VolumeX size={16} />}
            <span>
              {needsTapForAudio
                ? 'Tap for Sound'
                : soundOn
                  ? 'Stop Sound'
                  : 'Start Sound'}
            </span>
          </button>

          <button type="button" className="video-pill-btn" onClick={scrollToNote}>
            <span>Scroll Down</span>
            <ArrowDown size={16} />
          </button>
        </div>
      </section>

      {/* Section 4: Cool 100-word Birthday Wish Note + little bottom-right "for us" button */}
      <section
        ref={noteSectionRef}
        className="wish-note-section"
        aria-label="Birthday Wish Note"
      >
        <article className="wish-note-card">
          <div className="wish-note-header">
            <span className="wish-note-badge">
              <Sparkles size={15} />
              <span>{BIRTHDAY_CONFIG.wishNoteTitle}</span>
            </span>
            <span className="wish-note-age">21</span>
          </div>

          <h2 className="wish-note-heading">
            {BIRTHDAY_CONFIG.headlineScript}, {BIRTHDAY_CONFIG.recipientName}!
          </h2>

          <p className="wish-note-body">{BIRTHDAY_CONFIG.wishNoteText}</p>

          <div className="wish-note-footer">
            <button type="button" className="video-pill-btn" onClick={scrollToVideo}>
              <ArrowUp size={16} />
              <span>Back to Video</span>
            </button>
            <button type="button" className="video-pill-btn accent" onClick={scrollToTop}>
              <ArrowUp size={16} />
              <span>Back to Top</span>
            </button>
          </div>
        </article>

        <button
          type="button"
          className="for-us-little-btn"
          onClick={forUs.openModal}
          aria-label="For us secret page"
        >
          <Lock size={12} />
          <span>for us</span>
        </button>

        {forUs.modalOpen && (
          <ForUsPasswordModal
            errorMsg={forUs.errorMsg}
            onVerify={forUs.verifyForUsPassword}
            onClearError={forUs.clearError}
            onClose={forUs.closeModal}
          />
        )}
      </section>
    </div>
  );
}
