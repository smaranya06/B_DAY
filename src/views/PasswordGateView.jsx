import { useEffect, useRef, useState } from 'react';
import { Eye, EyeOff, KeyRound } from 'lucide-react';
import { createDuckSceneRenderer } from '../renderers/DuckSceneRenderer';

export default function PasswordGateView({ duckMood, burstTrigger, errorMsg, onVerify, onClearError }) {
  const mountRef = useRef(null);
  const rendererRef = useRef(null);

  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [shaking, setShaking] = useState(false);
  const [unlocking, setUnlocking] = useState(false);

  useEffect(() => {
    if (!mountRef.current) return undefined;
    const instance = createDuckSceneRenderer(mountRef.current);
    rendererRef.current = instance;
    return () => {
      instance.dispose();
      rendererRef.current = null;
    };
  }, []);

  useEffect(() => {
    rendererRef.current?.setMood(duckMood);
  }, [duckMood]);

  useEffect(() => {
    if (burstTrigger > 0) {
      rendererRef.current?.triggerBurst();
    }
  }, [burstTrigger]);

  function handleSubmit(e) {
    e.preventDefault();
    if (unlocking) return;

    const ok = onVerify(password);
    if (ok) {
      setUnlocking(true);
    } else {
      setShaking(false);
      requestAnimationFrame(() => setShaking(true));
    }
  }

  return (
    <>
      <div ref={mountRef} className="duck-3d-canvas" aria-hidden="true" />
      <div className="app-foreground">
        <main className="gate-wrapper">
          <section
            className={`gate-card-3d ${shaking ? 'shake' : ''} ${unlocking ? 'unlocking' : ''}`}
            onAnimationEnd={() => setShaking(false)}
            aria-labelledby="gate-heading"
          >
            <div className="gate-badge">🎂 Birthday Gate</div>

            <h1 id="gate-heading" className="gate-title">
              Enter Password
            </h1>

            <form onSubmit={handleSubmit} className="gate-form" noValidate>
              <label htmlFor="birthday-password" className="sr-only">
                Password
              </label>
              <div className={`password-input-wrap ${errorMsg ? 'has-error' : ''}`}>
                <KeyRound className="input-icon" size={19} aria-hidden="true" />
                <input
                  id="birthday-password"
                  type={showPassword ? 'text' : 'password'}
                  inputMode="numeric"
                  autoComplete="off"
                  autoFocus
                  placeholder="Password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errorMsg) onClearError();
                  }}
                  aria-invalid={Boolean(errorMsg)}
                  aria-describedby={errorMsg ? 'password-error' : undefined}
                />
                <button
                  type="button"
                  className="toggle-vis-btn"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              {errorMsg && (
                <div id="password-error" className="error-banner" role="alert">
                  <span>{errorMsg}</span>
                </div>
              )}

              <button type="submit" className="unlock-btn" disabled={unlocking}>
                {unlocking ? 'Unlocking...' : 'Enter'}
              </button>
            </form>
          </section>
        </main>
      </div>
    </>
  );
}
