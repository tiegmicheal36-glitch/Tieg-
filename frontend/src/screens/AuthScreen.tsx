import { useState, type FormEvent } from 'react';
import { ArrowLeft, ArrowRight, Eye, EyeOff, ImagePlus, LockKeyhole } from 'lucide-react';
import { estateNames } from '../constants/modules';
import { api, saveSession, type User } from '../services/api';
import { Brand } from '../components/Brand';

type AuthMode = 'login' | 'register' | 'forgot';
type AuthResponse = { token: string; user: User };
type AuthForm = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  country: string;
  city: string;
  gender: string;
  age: string;
  estate: string;
};

const initialForm: AuthForm = {
  name: '', email: '', password: '', confirmPassword: '', country: '', city: '',
  gender: '', age: '', estate: estateNames[0],
};

export function AuthScreen({ onAuthenticated }: { onAuthenticated: (user: User) => void }) {
  const [mode, setMode] = useState<AuthMode>('login');
  const [form, setForm] = useState(initialForm);
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [terms, setTerms] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [picture, setPicture] = useState('');

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setMessage('');
    if (mode === 'forgot') return;
    if (mode === 'register' && form.password !== form.confirmPassword) {
      setError('Your passwords do not match.');
      return;
    }
    if (mode === 'register' && !terms) {
      setError('Please agree to the terms before creating an account.');
      return;
    }

    setBusy(true);
    try {
      const body = mode === 'register'
        ? {
            name: form.name.trim(),
            email: form.email.trim(),
            password: form.password,
            country: form.country.trim(),
            city: form.city.trim(),
            gender: form.gender,
            age: Number(form.age),
            estate: form.estate,
          }
        : { email: form.email.trim(), password: form.password };
      const response = await api<AuthResponse>(mode === 'register' ? '/auth/register' : '/auth/login', {
        method: 'POST',
        body: JSON.stringify(body),
      });
      if (!response.token || !response.user) throw new Error('The backend returned an incomplete sign-in response.');
      saveSession(response.token, response.user, remember);
      onAuthenticated(response.user);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Unable to sign in right now.');
    } finally {
      setBusy(false);
    }
  }

  function choosePicture(file?: File) {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Choose an image file for your profile picture.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setPicture(typeof reader.result === 'string' ? reader.result : '');
    reader.readAsDataURL(file);
  }

  return (
    <main className="auth-screen">
      <div className="auth-background" aria-hidden="true" />
      <section className="auth-panel">
        <div className="auth-page-brand"><Brand /><span className="auth-brand-caption">A PLACE TO LEARN AND GROW</span></div>
        <div className="auth-heading">
          <span className="eyebrow">{mode === 'forgot' ? 'ACCOUNT RECOVERY' : 'THE LAMB AND HIS 144,000'}</span>
          <h1>{mode === 'login' ? 'Welcome back' : mode === 'register' ? 'Create your account' : 'Reset your password'}</h1>
          <p>{mode === 'login' ? 'Sign in to continue your Mount Zion City journey.' : mode === 'register' ? 'Join the community and begin your learning journey.' : 'Enter your email and we’ll guide you through recovery.'}</p>
        </div>

        {mode !== 'forgot' && (
          <div className="auth-tabs" role="tablist" aria-label="Choose sign-in or sign-up">
            <button
              id="login-tab"
              className={`auth-tab ${mode === 'login' ? 'selected' : ''}`}
              type="button"
              role="tab"
              aria-selected={mode === 'login'}
              aria-controls="auth-form-panel"
              onClick={() => { setMode('login'); setError(''); setMessage(''); }}
            >
              Sign in
            </button>
            <button
              id="register-tab"
              className={`auth-tab ${mode === 'register' ? 'selected' : ''}`}
              type="button"
              role="tab"
              aria-selected={mode === 'register'}
              aria-controls="auth-form-panel"
              onClick={() => { setMode('register'); setError(''); setMessage(''); }}
            >
              Create account
            </button>
          </div>
        )}

        {mode === 'register' && (
          <div className="profile-photo-field">
            <label className="picture-picker">
              <input type="file" accept="image/*" capture="user" onChange={(event) => choosePicture(event.target.files?.[0])} />
              {picture ? <img src={picture} alt="Selected profile preview" /> : <span className="picture-placeholder"><ImagePlus size={20} /></span>}
              <span>{picture ? 'Change profile photo' : 'Add a profile photo'}</span>
            </label>
            <small className="caption-note">Photo preview only; registration does not upload it because the backend has no profile-media endpoint.</small>
          </div>
        )}

        <form id="auth-form-panel" className="form-stack" role={mode === 'forgot' ? undefined : 'tabpanel'} aria-labelledby={mode === 'forgot' ? undefined : mode === 'register' ? 'register-tab' : 'login-tab'} onSubmit={submit}>
          {mode === 'register' && <label>Full name<input autoComplete="name" required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Your full name" /></label>}
          {mode !== 'forgot' && <label>Email address<input autoComplete="email" type="email" required value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="you@example.com" /></label>}
          {mode !== 'forgot' && (
            <label>Password
              <span className="password-control">
                <input autoComplete={mode === 'login' ? 'current-password' : 'new-password'} type={showPassword ? 'text' : 'password'} minLength={8} required value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} placeholder="At least 8 characters" />
                <button type="button" className="password-toggle" aria-label={showPassword ? 'Hide password' : 'Show password'} onClick={() => setShowPassword(!showPassword)}>{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button>
              </span>
            </label>
          )}
          {mode === 'register' && <>
            <label>Confirm password<input autoComplete="new-password" type={showPassword ? 'text' : 'password'} minLength={8} required value={form.confirmPassword} onChange={(event) => setForm({ ...form, confirmPassword: event.target.value })} placeholder="Enter your password again" /></label>
            <div className="form-row">
              <label>Country<input autoComplete="country-name" required value={form.country} onChange={(event) => setForm({ ...form, country: event.target.value })} placeholder="Country" /></label>
              <label>City or state<input autoComplete="address-level2" required value={form.city} onChange={(event) => setForm({ ...form, city: event.target.value })} placeholder="City / state" /></label>
            </div>
            <div className="form-row">
              <label>Gender<select required value={form.gender} onChange={(event) => setForm({ ...form, gender: event.target.value })}><option value="">Choose</option><option>Female</option><option>Male</option><option>Prefer not to say</option></select></label>
              <label>Age<input type="number" min="7" max="120" required value={form.age} onChange={(event) => setForm({ ...form, age: event.target.value })} placeholder="Age" /></label>
            </div>
            <label>Estate<select value={form.estate} onChange={(event) => setForm({ ...form, estate: event.target.value })}>{estateNames.map((estate) => <option key={estate}>{estate}</option>)}</select></label>
          </>}
          {mode === 'login' && <label className="check-label remember-option"><input type="checkbox" checked={remember} onChange={(event) => setRemember(event.target.checked)} />Remember me</label>}
          {mode === 'register' && <label className="check-label terms-check"><input type="checkbox" checked={terms} onChange={(event) => setTerms(event.target.checked)} />I agree to the terms and privacy policy.</label>}
          {error && <p className="form-message error-message" role="alert">{error}</p>}
          {message && <p className="form-message success-message" role="status">{message}</p>}
          {mode === 'forgot' && <div className="notice-card"><LockKeyhole size={20} /><span>Password reset isn’t available yet because the backend does not provide a reset endpoint. Contact the Mount Zion City team for help.</span></div>}
          {mode !== 'forgot' && <button className="primary-button" disabled={busy} type="submit">
            {busy ? <span className="button-spinner" /> : null}
            {busy ? 'Please wait…' : mode === 'login' ? 'Sign in' : 'Create account'}
            {!busy && <ArrowRight size={18} />}
          </button>}
        </form>
        {mode === 'login' && <button type="button" className="forgot-link" onClick={() => { setMode('forgot'); setError(''); setMessage(''); }}>Forgot password?</button>}
        {mode === 'forgot' && <button type="button" className="link-button auth-back-link" onClick={() => { setMode('login'); setError(''); }}><ArrowLeft size={15} /> Back to sign in</button>}
        <p className="auth-privacy"><LockKeyhole size={13} /> Your password is sent securely to the backend and is never saved on this device.</p>
      </section>
    </main>
  );
}
