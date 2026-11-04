import { useState } from 'react'; //@a

export default function CreateAccount() { //@a
  const [name, setName] = useState(''); //@a
  const [email, setEmail] = useState(''); //@a
  const [password, setPassword] = useState(''); //@a
  const [error, setError] = useState(''); //@a
  const [created, setCreated] = useState(false); //@a

  const handleSubmit = async (e: React.FormEvent) => { //@a
    e.preventDefault(); //@a
    try { //@a
      const res = await fetch('/api/signup', { //@a
        method: 'POST', //@a
        headers: { 'Content-Type': 'application/json' }, //@a
        body: JSON.stringify({ name, email, password }), //@a
      });
      if (res.status === 409) setError('An account with that email already exists.'); //@a
      else if (res.ok) setCreated(true); //@a
    } catch (err) { //@a
      console.error(err); //@a
    }
  };

  if (created) return <p className="text-center font-medium">Welcome aboard! 🎉</p>; //@a

  return (
    <form //@a
      onSubmit={handleSubmit} //@a
      className="rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50 to-purple-50 p-6" //@a
    >
      <h3 className="text-lg font-bold">Create your account</h3> //@a
      <p className="text-sm text-gray-500">Join us in just a few seconds.</p> //@a
      <input //@a
        type="text" //@a
        required //@a
        placeholder="Full name" //@a
        value={name} //@a
        onChange={(e) => setName(e.target.value)} //@a
        className="mt-3 w-full rounded-lg border px-3 py-2" //@a
      />
      <input //@a
        type="email" //@a
        required //@a
        placeholder="Email" //@a
        value={email} //@a
        onChange={(e) => setEmail(e.target.value)} //@a
        className="mt-2 w-full rounded-lg border px-3 py-2" //@a
      />
      <input //@a
        type="password" //@a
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
