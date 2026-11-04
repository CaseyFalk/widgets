import { useState } from 'react'; //@a
import './SignupForm.css'; //@a
// .signup-button { background: #fd4d57; color: #fff; text-transform: uppercase; border-radius: 0; } //@y

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; //@a

export function SignupForm() { //@a
  const [email, setEmail] = useState(''); //@a
  const [password, setPassword] = useState(''); //@a
  const [error, setError] = useState(''); //@a
  const [created, setCreated] = useState(false); //@a

  async function handleSubmit(e: React.FormEvent) { //@a
    e.preventDefault(); //@a
    if (!EMAIL_PATTERN.test(email)) return setError('Please enter a valid email address.'); //@y

    const strong = //@y
      password.length >= 10 && //@y
      /\d/.test(password) && //@y
      /[A-Z]/.test(password) && //@y
      /[^A-Za-z0-9]/.test(password); //@a
    if (!strong) { //@y
      return setError('Password must be at least 10 characters and include a number, a capital letter, and a special character.'); //@y
    }

    const res = await fetch('/api/register', { //@a
      method: 'POST', //@a
      headers: { 'Content-Type': 'application/json' }, //@a
      body: JSON.stringify({ email, password }), //@a
    });
    if (res.status === 409) return setError('This email is already registered.'); //@a
    if (!res.ok) return setError('Please enter a valid email address.'); //@a
    setCreated(true); //@a
  }

  if (created) return <p className="signup-success">Account created!</p>; //@a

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
      {error && <p className="signup-error">{error}</p>} //@y
      <button className="signup-button">Create account</button> //@y
    </form>
  );
}
