import { RotateCcw, Sparkles, Wind, X } from 'lucide-react';
import { BIRTHDAY_CONFIG } from '../models/birthdayConfig';

export default function CakeCeremonyModal({
  phase,
  onBlowAndCut,
  onReplay,
  onClose,
}) {
  const isLit = phase === 'lit';
  const isBlowing = phase === 'blowing';
  const isCutting = phase === 'cutting';
  const isSliced = phase === 'sliced';
  const flamesOn = isLit;
  const showSmoke = isBlowing || isCutting || isSliced;

  return (
    <div
      className="cake-modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cake-ceremony-title"
    >
      <div className="cake-modal-card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="for-us-close-btn"
          onClick={onClose}
          aria-label="Close cake ceremony"
        >
          <X size={16} />
        </button>

        <div className="for-us-badge">🎂 21st Birthday Cake</div>
        <h2 id="cake-ceremony-title" className="cake-modal-title">
          {isSliced
            ? `Happy 21st Birthday, ${BIRTHDAY_CONFIG.recipientName}!`
            : isCutting
              ? 'Cutting the Cake...'
              : isBlowing
                ? 'Make a Wish!'
                : 'Make a Wish & Blow Out 21'}
        </h2>

        {/* Interactive Animated Cake Stage */}
        <div
          className={`cake-ceremony-stage phase-${phase}`}
          onClick={isLit ? onBlowAndCut : undefined}
        >
          {/* Wind gust streaks when blowing */}
          {isBlowing && (
            <div className="wind-gust-layer" aria-hidden="true">
              <span className="wind-streak w1" />
              <span className="wind-streak w2" />
              <span className="wind-streak w3" />
            </div>
          )}

          {/* Animated Knife slicing down through the cake */}
          <div className={`cake-knife-wrap ${isCutting ? 'cutting' : isSliced ? 'cut-done' : ''}`} aria-hidden="true">
            <svg viewBox="0 0 180 60" className="cake-knife-svg">
              <defs>
                <linearGradient id="bladeGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#ffffff" />
                  <stop offset="55%" stopColor="#d1d5db" />
                  <stop offset="100%" stopColor="#9ca3af" />
                </linearGradient>
                <linearGradient id="handleGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#ffd166" />
                  <stop offset="100%" stopColor="#d97706" />
                </linearGradient>
              </defs>
              {/* Silver blade */}
              <path
                d="M12 34 Q45 14 114 20 L114 38 L18 38 Q10 38 12 34 Z"
                fill="url(#bladeGrad)"
                stroke="#f8fafc"
                strokeWidth="1.5"
              />
              {/* Golden bolster & handle */}
              <rect x="112" y="21" width="6" height="16" rx="2" fill="#b45309" />
              <rect x="118" y="20" width="54" height="17" rx="8" fill="url(#handleGrad)" />
            </svg>
          </div>

          {/* Number "21" Candles on top */}
          <div className="candles-21-row">
            {['2', '1'].map((digit, idx) => (
              <div key={digit} className="candle-21-unit">
                {flamesOn && (
                  <span className={`candle-21-flame f-${idx}`} aria-hidden="true" />
                )}
                {showSmoke && (
                  <span className="candle-21-smoke" aria-hidden="true" />
                )}
                <span className="candle-21-wick" aria-hidden="true" />
                <span className="candle-21-digit">{digit}</span>
              </div>
            ))}
          </div>

          {/* Multi-tier Birthday Cake + Separating Slice */}
          <div className="luxury-cake-wrap" aria-hidden="true">
            <div className="cake-main-body">
              {/* Top Tier */}
              <div className="luxury-tier-top">
                <div className="tier-icing-drips">
                  <span className="drip d1" />
                  <span className="drip d2" />
                  <span className="drip d3" />
                  <span className="drip d4" />
                  <span className="drip d5" />
                </div>
                <div className="cake-sprinkles">
                  <span /><span /><span /><span /><span /><span />
                </div>
              </div>

              {/* Bottom Tier */}
              <div className="luxury-tier-bottom">
                <div className="tier-icing-drips bottom">
                  <span className="drip d1" />
                  <span className="drip d2" />
                  <span className="drip d3" />
                  <span className="drip d4" />
                  <span className="drip d5" />
                  <span className="drip d6" />
                </div>
                <span className="cake-ankita-ribbon">ANKITA • 21</span>
              </div>
            </div>

            {/* Cut Slice Wedge that separates smoothly after knife cuts */}
            <div className={`cake-cut-slice ${isSliced ? 'pulled-out' : ''}`}>
              <div className="slice-top-frosting" />
              <div className="slice-sponge-layer" />
              <div className="slice-cream-layer" />
              <div className="slice-sponge-layer" />
            </div>

            {/* Cut seam flash line */}
            {(isCutting || isSliced) && <div className="cake-cut-seam" />}

            {/* Golden Cake Stand Plate */}
            <div className="luxury-cake-plate" />
            <div className="luxury-cake-pedestal" />
          </div>

          {/* Celebration sparkles when sliced */}
          {isSliced && (
            <div className="cake-slice-sparkles" aria-hidden="true">
              <span>✨</span>
              <span>🎉</span>
              <span>🍰</span>
              <span>💛</span>
            </div>
          )}
        </div>

        {/* Action Footer */}
        <div className="cake-modal-actions">
          {isLit && (
            <button type="button" className="unlock-btn cake-blow-btn" onClick={onBlowAndCut}>
              <Wind size={18} />
              <span>Blow Out 21 &amp; Cut Cake</span>
            </button>
          )}

          {(isBlowing || isCutting) && (
            <div className="cake-progress-pill">
              <Sparkles size={16} />
              <span>{isBlowing ? 'Blowing out the 21 candles...' : 'Slicing the birthday cake...'}</span>
            </div>
          )}

          {isSliced && (
            <div className="cake-done-row">
              <button type="button" className="video-pill-btn" onClick={onReplay}>
                <RotateCcw size={15} />
                <span>Cut Again</span>
              </button>
              <button type="button" className="video-pill-btn accent" onClick={onClose}>
                <Sparkles size={15} />
                <span>Yay! Done</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
