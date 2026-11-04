import { useState } from 'react'; //@a

export default function NewsletterSignup() { //@a
  const [email, setEmail] = useState(''); //@a
  const [message, setMessage] = useState(''); //@a

  const handleSubmit = async (e: React.FormEvent) => { //@a
    e.preventDefault(); //@a
    try { //@a
      const res = await fetch('/api/newsletter', { //@a
        method: 'POST', //@a
        headers: { 'Content-Type': 'application/json' }, //@a
        body: JSON.stringify({ email }), //@a
      });
      if (res.status === 409) setMessage("You're already on the list!"); //@a
      else if (res.ok) setMessage("You're subscribed! 🎉"); //@a
    } catch (err) { //@a
      console.error(err); //@a
    }
  };

  if (message) return <p className="text-center font-medium">{message}</p>; //@a

  return (
    <form //@a
      onSubmit={handleSubmit} //@a
      className="rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50 to-purple-50 p-6" //@a
    >
      <h3 className="text-lg font-bold">Stay in the loop</h3> //@a
      <p className="text-sm text-gray-500">Get our best posts delivered straight to your inbox.</p> //@a
      <input //@a
        type="email" //@a
        required //@a
        placeholder="Enter your email" //@a
        value={email} //@a
        onChange={(e) => setEmail(e.target.value)} //@a
        className="mt-3 w-full rounded-lg border px-3 py-2" //@a
      />
      <button className="mt-2 w-full rounded-lg bg-indigo-600 py-2 font-semibold text-white"> //@a
        Subscribe //@a
      </button>
    </form>
  );
}
