import { useState } from 'react'; //@a
import './SignupForm.css'; //@a

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; //@a
const RULES = [ //@y
  { label: 'At least 10 characters', test: (p: string) => p.length >= 10 }, //@y
  { label: 'At least one number', test: (p: string) => /\d/.test(p) }, //@y
  { label: 'At least one capital letter', test: (p: string) => /[A-Z]/.test(p) }, //@y
  { label: 'At least one special character (!@#$%^&*)', test: (p: string) => /[!@#$%^&*]/.test(p) }, //@y
];

export function SignupForm() { //@a
  const [email, setEmail] = useState(''); //@a
  const [password, setPassword] = useState(''); //@a
  const [status, setStatus] = useState<'idle' | 'sending' | 'done'>('idle'); //@a
  const [error, setError] = useState<string | null>(null); //@a

  async function handleSubmit(e: React.FormEvent) { //@a
    e.preventDefault(); //@a
    if (!EMAIL_PATTERN.test(email)) return setError('Please enter a valid email address.'); //@y
    if (!RULES.every((r) => r.test(password))) return setError('Please meet every password rule.'); //@y

    setError(null); //@a
    setStatus('sending'); //@y
    try { //@a
      const res = await fetch('/api/accounts', { //@y
        method: 'POST', //@y
        headers: { 'Content-Type': 'application/json' }, //@a
        body: JSON.stringify({ email, password }), //@y
      });
      if (res.ok) return setStatus('done'); //@y
      if (res.status !== 409) throw new Error(`Unexpected status ${res.status}`); //@a
      setStatus('idle'); //@a
      setError("We couldn't create your account. If you already have one, try signing in."); //@y
    } catch { //@a
      setStatus('idle'); //@a
      setError('Something went wrong.'); //@a
    }
  }

  if (status === 'done') return <p className="signup-success">Check your inbox to confirm your account.</p>; //@y

  return (
    <form className="signup" onSubmit={handleSubmit} noValidate> //@a
      <h3>Create your account</h3> //@y
      <div className="signup-row"> //@a
        <label> //@y
          Email //@y
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} /> //@y
        </label>
        <label> //@y
          Password //@y
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} /> //@y
        </label>
      </div>
      <ul className="signup-rules"> //@y
        {RULES.map((r) => ( //@y
          <li key={r.label} className={r.test(password) ? 'met' : ''}> //@a
            {r.test(password) ? '✓' : '○'} {r.label} //@y
          </li>
        ))}
      </ul>
      {error && <p className="signup-error">{error}</p>} //@y
      <button className="signup-button" disabled={status === 'sending'}> //@y
        {status === 'sending' ? 'Creating account…' : 'Create account'} //@y
      </button>
    </form>
  );
}
