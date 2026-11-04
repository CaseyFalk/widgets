import { useState, type FormEvent } from 'react'; //@y
import './SignupForm.css'; //@y

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; //@a
const RULES = [ //@y
  { label: 'At least 10 characters', test: (p: string) => p.length >= 10 }, //@y
  { label: 'At least one number', test: (p: string) => /\d/.test(p) }, //@y
  { label: 'At least one capital letter', test: (p: string) => /[A-Z]/.test(p) }, //@y
  { label: 'At least one special character (!@#$%^&*)', test: (p: string) => /[!@#$%^&*]/.test(p) }, //@y
];

export function SignupForm() { //@y
  const [email, setEmail] = useState(''); //@y
  const [password, setPassword] = useState(''); //@y
  const [sending, setSending] = useState(false); //@y
  const [done, setDone] = useState(false); //@y
  const [error, setError] = useState(''); //@y

  async function handleSubmit(e: FormEvent) { //@y
    e.preventDefault(); //@y
    if (!EMAIL.test(email)) return setError('Please enter a valid email address.'); //@y
    if (!RULES.every((r) => r.test(password))) return setError('Please meet every password rule.'); //@y

    setError(''); //@y
    setSending(true); //@y
    const res = await fetch('/api/accounts', { //@y
      method: 'POST', //@y
      headers: { 'Content-Type': 'application/json' }, //@y
      body: JSON.stringify({ email, password }), //@y
    }).catch(() => null); //@y
    setSending(false); //@y

    if (res?.ok) return setDone(true); //@y
    // 409 = email taken. Don't confirm it, so we don't reveal who has an account. //@y
    if (res?.status === 409) { //@y
      return setError("We couldn't create your account. If you already have one, try signing in."); //@y
    }
    setError('Something went wrong. Please try again.'); //@y
  }

  if (done) return <p role="status">Check your inbox to confirm your account.</p>; //@y

  return (
    <form className="signup" onSubmit={handleSubmit} noValidate> //@y
      <h3>Create your account</h3> //@y
      <div className="fields" style={{ display: 'flex', flexDirection: 'column' }}> //@y
        <label> //@y
          Email //@y
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} /> //@y
        </label>
        <label> //@y
          Password //@y
          <input //@y
            type="password" //@y
            autoComplete="new-password" //@y
            value={password} //@y
            onChange={(e) => setPassword(e.target.value)} //@y
          />
        </label>
      </div>
      <ul className="rules" aria-live="polite"> //@y
        {RULES.map((r) => ( //@y
          <li key={r.label} className={r.test(password) ? 'met' : ''}> //@y
            {r.test(password) ? '✓' : '○'} {r.label} //@y
          </li>
        ))}
      </ul>
      {error && <p className="error" role="alert">{error}</p>} //@y
      <button disabled={sending}>{sending ? 'Creating account…' : 'Create account'}</button> //@y
    </form>
  );
}
