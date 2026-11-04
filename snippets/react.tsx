import { useState, type FormEvent } from 'react'; //@y
import './SignupForm.css'; //@y

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; //@a

export function SignupForm() { //@y
  const [email, setEmail] = useState(''); //@y
  const [consent, setConsent] = useState(false); //@y
  const [sending, setSending] = useState(false); //@y
  const [done, setDone] = useState(false); //@y
  const [error, setError] = useState(''); //@y

  async function handleSubmit(e: FormEvent) { //@y
    e.preventDefault(); //@y
    if (!EMAIL.test(email)) return setError('Please enter a valid email address.'); //@y
    if (!consent) return setError('Please check the box to subscribe.'); //@y

    setError(''); //@y
    setSending(true); //@y
    const res = await fetch('/api/subscribe', { //@y
      method: 'POST', //@y
      headers: { 'Content-Type': 'application/json' }, //@y
      body: JSON.stringify({ email }), //@y
    }).catch(() => null); //@y
    setSending(false); //@y

    // 409 = already subscribed. Treat as success so we don't reveal who's on the list. //@y
    if (res && (res.ok || res.status === 409)) return setDone(true); //@y
    setError('Something went wrong. Please try again.'); //@y
  }

  if (done) return <p role="status">Thanks! Check your inbox to confirm.</p>; //@y

  return (
    <form className="signup" onSubmit={handleSubmit} noValidate> //@y
      <h3>Keep up with our latest posts.</h3> //@y
      <div className="row"> //@y
        <input //@y
          type="email" //@y
          aria-label="Email address" //@y
          placeholder="you@example.com" //@y
          value={email} //@y
          onChange={(e) => setEmail(e.target.value)} //@y
        />
        <button disabled={sending}>{sending ? 'Subscribing…' : 'Subscribe'}</button> //@y
      </div>
      <label> //@y
        <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} /> //@y
        Send me the monthly newsletter. //@y
      </label>
      {error && <p className="error" role="alert">{error}</p>} //@y
    </form>
  );
}
