import { useState } from 'react'; //@a
import './SignupForm.css'; //@a
// .signup-button { background: #fd4d57; color: #fff; text-transform: uppercase; border-radius: 0; } //@y

export function SignupForm() { //@a
  const [email, setEmail] = useState(''); //@a
  const [error, setError] = useState(''); //@a
  const [subscribed, setSubscribed] = useState(false); //@a

  async function handleSubmit(e: React.FormEvent) { //@a
    e.preventDefault(); //@a
    if (!/^\S+@\S+\.\S+$/.test(email)) { //@a
      return setError('Please enter a valid email address.'); //@y
    }

    const res = await fetch('/api/subscribe', { //@a
      method: 'POST', //@a
      headers: { 'Content-Type': 'application/json' }, //@a
      body: JSON.stringify({ email }), //@a
    });
    if (res.status === 409) return setError('This email is already subscribed.'); //@a
    if (!res.ok) return setError('Please enter a valid email address.'); //@a
    setSubscribed(true); //@a
  }

  if (subscribed) return <p className="signup-success">Thanks for subscribing!</p>; //@a

  return (
    <form className="signup" onSubmit={handleSubmit} noValidate> //@a
      <h3>Keep up with our latest posts.</h3> //@y
      <div className="signup-row"> //@y
        <input //@y
          type="email" //@y
          aria-label="Email" //@a
          placeholder="you@example.com" //@a
          value={email} //@a
          onChange={(e) => setEmail(e.target.value)} //@a
        />
        <button className="signup-button">Subscribe</button> //@y
      </div>
      {error && <p className="signup-error">{error}</p>} //@y
    </form>
  );
}
