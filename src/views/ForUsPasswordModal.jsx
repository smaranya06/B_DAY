import { useState } from 'react';
import { Eye, EyeOff, Lock, X } from 'lucide-react';

export default function ForUsPasswordModal({ errorMsg, onVerify, onClearError, onClose }) {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [shaking, setShaking] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    const ok = onVerify(password);
    if (!ok) {
      setShaking(false);
      requestAnimationFrame(() => setShaking(true));
    }
  }

  return (
    <div
      className="for-us-modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="for-us-title"
    >
      <div
        className={`for-us-modal-card ${shaking ? 'shake' : ''}`}
        onClick={(e) => e.stopPropagation()}
        onAnimationEnd={() => setShaking(false)}
      >
        <button
          type="button"
          className="for-us-close-btn"
          onClick={onClose}
          aria-label="Close password popup"
        >
          <X size={16} />
        </button>

        <div className="for-us-badge">🔒 For Us</div>
        <h2 id="for-us-title" className="for-us-title">
          Enter Secret Password
        </h2>

        <form onSubmit={handleSubmit} className="gate-form" noValidate>
          <label htmlFor="for-us-password" className="sr-only">
            For Us Password
          </label>
          <div className={`password-input-wrap ${errorMsg ? 'has-error' : ''}`}>
            <Lock className="input-icon" size={18} aria-hidden="true" />
            <input
              id="for-us-password"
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
              aria-describedby={errorMsg ? 'for-us-error' : undefined}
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
            <div id="for-us-error" className="error-banner" role="alert">
              <span>{errorMsg}</span>
            </div>
          )}

          <button type="submit" className="unlock-btn">
            Enter
          </button>
        </form>
      </div>
    </div>
  );
}
