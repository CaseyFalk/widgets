import { useId, useState } from 'react'
import type { CSSProperties, FormEvent } from 'react'

const PASSWORD_RULES = [
  { text: 'At least 10 characters', check: (password: string) => password.length >= 10 },
  { text: 'At least one number', check: (password: string) => /[0-9]/.test(password) },
  { text: 'At least one capital letter', check: (password: string) => /[A-Z]/.test(password) },
  {
    text: 'At least one special character (!@#$%^&*)',
    check: (password: string) => /[!@#$%^&*]/.test(password),
  },
]

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const BRAND_RED = '#fd4d57'
const BRAND_RED_HOVER = '#e8434d'

const styles = {
  root: {
    boxSizing: 'border-box',
    width: '100%',
    padding: '10px',
    background: '#fff',
    color: '#1a1a1a',
    fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
    fontSize: '14px',
    lineHeight: '20px',
  },
  doneMessage: { margin: 0, fontSize: '16px', lineHeight: '24px' },
  form: { display: 'flex', flexDirection: 'column', gap: '8px' },
  heading: { margin: 0, fontSize: '18px', lineHeight: '22px', fontWeight: 700 },
  fields: { display: 'flex', flexDirection: 'column', gap: '6px' },
  field: { display: 'flex', alignItems: 'center', gap: '8px' },
  fieldLabel: { flex: '0 0 68px', fontWeight: 600 },
  input: {
    flex: 1,
    minWidth: 0,
    boxSizing: 'border-box',
    height: '32px',
    padding: '0 8px',
    border: '1px solid #767676',
    borderRadius: 0,
    background: '#fff',
    color: '#1a1a1a',
    fontFamily: 'inherit',
    fontSize: '14px',
  },
  rules: {
    display: 'grid',
    gridTemplateColumns: 'auto 1fr',
    columnGap: '24px',
    margin: 0,
    padding: 0,
    listStyle: 'none',
    fontSize: '13px',
    lineHeight: '18px',
  },
  rule: { display: 'flex', gap: '6px', color: '#595959' },
  ruleMet: { display: 'flex', gap: '6px', color: '#1a7f37' },
  ruleIcon: { flex: '0 0 14px', textAlign: 'center' },
  screenReaderOnly: {
    position: 'absolute',
    width: '1px',
    height: '1px',
    overflow: 'hidden',
    clipPath: 'inset(50%)',
    whiteSpace: 'nowrap',
  },
  error: { margin: 0, color: '#b3261e', fontSize: '13px', lineHeight: '16px' },
  button: {
    height: '34px',
    border: 0,
    borderRadius: 0,
    background: BRAND_RED,
    color: '#fff',
    fontFamily: 'inherit',
    fontSize: '14px',
    fontWeight: 700,
    letterSpacing: '0.04em',
    textTransform: 'uppercase',
    cursor: 'pointer',
  },
} satisfies Record<string, CSSProperties>

export default function SignupForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [sending, setSending] = useState(false)
  const [done, setDone] = useState(false)
  const [error, setError] = useState('')
  const rulesId = useId()

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!EMAIL_PATTERN.test(email)) {
      setError('Please enter a valid email address.')
      return
    }
    if (!PASSWORD_RULES.every((rule) => rule.check(password))) {
      setError(
        'Password must be at least 10 characters and include a number, a capital letter, and a special character.',
      )
      return
    }

    setError('')
    setSending(true)
    const response = await fetch('/api/accounts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    }).catch(() => null)
    setSending(false)

    if (response?.ok) {
      setDone(true)
    } else if (response?.status === 409) {
      // The email is taken, but we word this neutrally so the form doesn't
      // reveal who has an account.
      setError("We couldn't create your account. If you already have one, try signing in.")
    } else {
      setError('Something went wrong. Please try again.')
    }
  }

  return (
    <div style={styles.root}>
      {/* Always mounted, because screen readers only reliably announce a status
          region that was already on the page before its text changed. */}
      <div role="status">
        {done && <p style={styles.doneMessage}>Check your inbox to confirm your account.</p>}
      </div>

      {!done && (
        <form className="signup" noValidate onSubmit={handleSubmit} style={styles.form}>
          <h3 style={styles.heading}>Create your account</h3>

          <div className="fields" style={styles.fields}>
            <label style={styles.field}>
              <span style={styles.fieldLabel}>Email</span>
              <input
                type="email"
                name="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                style={styles.input}
              />
            </label>
            <label style={styles.field}>
              <span style={styles.fieldLabel}>Password</span>
              <input
                type="password"
                name="password"
                autoComplete="new-password"
                aria-describedby={rulesId}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                style={styles.input}
              />
            </label>
          </div>

          {/* role="list" keeps list semantics in Safari, which drops them with
              list-style: none. aria-atomic makes a change read the whole rule,
              not just the word that changed. */}
          <ul id={rulesId} role="list" aria-live="polite" style={styles.rules}>
            {PASSWORD_RULES.map((rule) => {
              const met = rule.check(password)
              return (
                <li
                  key={rule.text}
                  className={met ? 'met' : undefined}
                  aria-atomic="true"
                  style={met ? styles.ruleMet : styles.rule}
                >
                  <span aria-hidden="true" style={styles.ruleIcon}>
                    {met ? '✓' : '○'}
                  </span>
                  <span>{rule.text}</span>
                  <span style={styles.screenReaderOnly}>{met ? ', met' : ', not met'}</span>
                </li>
              )
            })}
          </ul>

          {error && (
            <p className="error" role="alert" style={styles.error}>
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={sending}
            onMouseEnter={(event) => (event.currentTarget.style.background = BRAND_RED_HOVER)}
            onMouseLeave={(event) => (event.currentTarget.style.background = BRAND_RED)}
            style={sending ? { ...styles.button, opacity: 0.7, cursor: 'not-allowed' } : styles.button}
          >
            {sending ? 'Creating account…' : 'Create account'}
          </button>
        </form>
      )}
    </div>
  )
}
