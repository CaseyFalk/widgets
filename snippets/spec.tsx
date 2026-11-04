import { useState } from 'react'; //@a
import './SignupForm.css'; //@a

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; //@a

export function SignupForm() { //@a
  const [email, setEmail] = useState(''); //@a
  const [agreed, setAgreed] = useState(false); //@a
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle'); //@a
  const [error, setError] = useState<string | null>(null); //@a

  async function handleSubmit(e: React.FormEvent) { //@a
    e.preventDefault(); //@a
    if (!EMAIL_PATTERN.test(email)) return setError('Please enter a valid email address.'); //@y
    if (!agreed) return setError('Please check the box to subscribe.'); //@y

    setError(null); //@a
    setStatus('submitting'); //@y
    try { //@a
      const res = await fetch('/api/subscribe', { //@y
        method: 'POST', //@y
        headers: { 'Content-Type': 'application/json' }, //@a
        body: JSON.stringify({ email }), //@a
      });
      // Treat "already subscribed" as success so we don't reveal who's on the list. //@y
      if (res.ok || res.status === 409) return setStatus('success'); //@a
      throw new Error(`Unexpected status ${res.status}`); //@a
    } catch { //@a
      setStatus('idle'); //@a
      setError('Something went wrong.'); //@a
    }
  }

  if (status === 'success') return <p className="signup-success">Thanks! Check your inbox to confirm.</p>; //@y

  return (
    <form className="signup" onSubmit={handleSubmit} noValidate> //@a
      <h3>Keep up with our latest posts.</h3> //@y
      <div className="signup-row"> //@y
        <input //@y
          type="email" //@y
          aria-label="Email address" //@a
          placeholder="you@example.com" //@a
          value={email} //@a
          onChange={(e) => setEmail(e.target.value)} //@a
        />
        <button className="signup-button" disabled={status === 'submitting'}> //@y
          {status === 'submitting' ? 'Subscribing…' : 'Subscribe'} //@y
        </button>
      </div>
      <label className="signup-consent"> //@y
        <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} /> //@y
        Send me the monthly newsletter. //@y
      </label>
      {error && <p className="signup-error">{error}</p>} //@y
    </form>
  );
}
