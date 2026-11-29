import { useState } from 'react';
import { Link } from 'react-router-dom';
import Helix from '../three/Helix';
import { Seo, Logo } from '../components/ui';
import { Field } from '../components/course';

export default function Login() {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [toast, setToast] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setToast(true);
    window.setTimeout(() => setToast(false), 5000);
  };

  return (
    <>
      <Seo title="Login — BioNexam" description="Sign in to your BioNexam student account. Student dashboards are launching soon." path="/login" />

      <section className="auth">
        <div className="auth__visual">
          <Helix orientation="vertical" bias="0%" opacity={0.8} />
          <div className="auth__visual-inner">
            <Logo light />
            <h2 className="h2" style={{ color: '#fff', marginTop: 24 }}>
              Learn, research and innovate.
            </h2>
            <p className="lead" style={{ color: '#cfe0da', maxWidth: 360 }}>
              Your student dashboard — courses, certificates and project tracking — is on its way.
            </p>
          </div>
        </div>

        <div className="auth__panel">
          <div className="auth__card">
            <div className="auth__switch">
              <button className={mode === 'login' ? 'on' : ''} onClick={() => setMode('login')}>
                Sign in
              </button>
              <button className={mode === 'signup' ? 'on' : ''} onClick={() => setMode('signup')}>
                Create account
              </button>
            </div>

            <h1 className="h3">{mode === 'login' ? 'Welcome back' : 'Create your account'}</h1>

            <button className="googlebtn" onClick={submit} type="button">
              <GoogleIcon /> Continue with Google
            </button>
            <div className="auth__or">
              <span>or</span>
            </div>

            <form onSubmit={submit} noValidate>
              {mode === 'signup' && (
                <Field label="Full name">
                  <input placeholder="Your name" />
                </Field>
              )}
              <Field label="Email">
                <input type="email" placeholder="you@email.com" />
              </Field>
              <Field label="Password">
                <input type="password" placeholder="••••••••" />
              </Field>
              <button className="btn btn--primary auth__submit" type="submit">
                <span>{mode === 'login' ? 'Sign in' : 'Create account'}</span>
                <span className="arrow">
                  <svg viewBox="0 0 16 16" width="13" height="13" fill="none">
                    <path d="M4 12L12 4M12 4H5M12 4V11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </button>
            </form>

            <p className="auth__foot meta">
              By continuing you agree to our <Link to="/terms">Terms</Link> and <Link to="/privacy">Privacy Policy</Link>.
            </p>
          </div>
        </div>
      </section>

      <div className={`toast ${toast ? 'is-shown' : ''}`} role="status">
        <span className="toast__dot" />
        Student accounts are launching soon. We'll email you when the dashboard opens.
      </div>
    </>
  );
}

const GoogleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden>
    <path fill="#4285F4" d="M17.6 9.2c0-.6 0-1.1-.1-1.6H9v3.3h4.8a4 4 0 01-1.8 2.6v2.1h2.9c1.7-1.6 2.7-3.9 2.7-6.4z" />
    <path fill="#34A853" d="M9 18c2.4 0 4.5-.8 6-2.2l-2.9-2.1c-.8.5-1.8.9-3.1.9-2.4 0-4.4-1.6-5.1-3.8H.9v2.2A9 9 0 009 18z" />
    <path fill="#FBBC05" d="M3.9 10.8a5.4 5.4 0 010-3.5V5.1H.9a9 9 0 000 8l3-2.3z" />
    <path fill="#EA4335" d="M9 3.6c1.3 0 2.5.5 3.4 1.3l2.6-2.6A9 9 0 00.9 5.1l3 2.3C4.6 5.2 6.6 3.6 9 3.6z" />
  </svg>
);
