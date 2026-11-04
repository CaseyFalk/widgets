import { useState } from 'react'; //@a
import './EmailSignupForm.css'; //@a

export function EmailSignupForm() { //@a
  const [email, setEmail] = useState(''); //@a
  const [submitted, setSubmitted] = useState(false); //@a

  const handleSubmit = (e: React.FormEvent) => { //@a
    e.preventDefault(); //@a
    try { //@a
      const signups: string[] = JSON.parse(localStorage.getItem('signups') ?? '[]'); //@a
      if (signups.includes(email)) throw new Error('Duplicate email'); //@a
      localStorage.setItem('signups', JSON.stringify([...signups, email])); //@a
      setSubmitted(true); //@a
    } catch (err) { //@a
      alert(`Something went wrong: ${(err as Error).message}`); //@a
    }
  };

  if (submitted) return <p className="signup-success">Thanks for signing up!</p>; //@a

  return (
    <form className="signup-form" onSubmit={handleSubmit}> //@y
      <label htmlFor="signup-email">Email address</label> //@a
      <input //@y
        id="signup-email" //@a
        type="email" //@y
        required //@a
        placeholder="name@example.com" //@a
        value={email} //@a
        onChange={(e) => setEmail(e.target.value)} //@a
      />
      <button type="submit">Sign up</button> //@a
    </form>
  );
}
