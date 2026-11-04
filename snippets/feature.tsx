import { useState } from 'react'; //@a

export function SignupForm() { //@a
  const [email, setEmail] = useState(''); //@a
  const [password, setPassword] = useState(''); //@a
  const [error, setError] = useState(''); //@a
  const [submitted, setSubmitted] = useState(false); //@a

  const handleSubmit = (e: React.FormEvent) => { //@a
    e.preventDefault(); //@a
    if (password.length < 8) { //@a
      return setError('Password must be at least 8 characters.'); //@a
    }
    const users = JSON.parse(localStorage.getItem('users') ?? '[]'); //@a
    localStorage.setItem('users', JSON.stringify([...users, { email, password }])); //@a
    setSubmitted(true); //@a
  };

  if (submitted) return <p className="text-center font-medium">Welcome aboard! 🎉</p>; //@a

  return (
    <form //@y
      onSubmit={handleSubmit} //@a
      className="rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50 to-purple-50 p-6" //@a
    >
      <h3 className="text-lg font-bold">Create your account</h3> //@a
      <p className="text-sm text-gray-500">Join us in just a few seconds.</p> //@a
      <input //@y
        type="email" //@y
        required //@a
        placeholder="Email" //@a
        value={email} //@a
        onChange={(e) => setEmail(e.target.value)} //@a
        className="mt-3 w-full rounded-lg border px-3 py-2" //@a
      />
      <input //@y
        type="password" //@y
        required //@a
        placeholder="Password" //@a
        value={password} //@a
        onChange={(e) => setPassword(e.target.value)} //@a
        className="mt-2 w-full rounded-lg border px-3 py-2" //@a
      />
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>} //@a
      <button className="mt-2 w-full rounded-lg bg-indigo-600 py-2 font-semibold text-white"> //@a
        Sign up //@a
      </button>
    </form>
  );
}
