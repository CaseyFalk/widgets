import { useId, useState, type CSSProperties, type SubmitEvent } from 'react'

const PASSWORD_RULES = [
  {
    text: 'At least 10 characters',
    check: (password: string) => password.length >= 10,
  },
  {
    text: 'At least one number',
    check: (password: string) => /[0-9]/.test(password),
  },
  {
    text: 'At least one capital letter',
    check: (password: string) => /[A-Z]/.test(password),
  },
  {
    text: 'At least one special character (!@#$%^&*)',
    check: (password: string) => /[!@#$%^&*]/.test(password),
  },
]

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const BRAND_RED = '#fd4d57'
const BRAND_RED_HOVER = '#e8434d'

const styles = {
  container: {
    boxSizing: 'border-box',
    width: '100%',
    padding: 10,
    background: '#ffffff',
    color: '#1a1a1a',
    fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
    fontSize: 14,
    lineHeight: '20px',
  },
  status: {
    margin: 0,
    fontSize: 16,
    lineHeight: '24px',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
  },
  heading: {
    margin: 0,
    fontSize: 18,
    lineHeight: '22px',
    fontWeight: 700,
  },
  fields: {
    display: 'flex',
    flexDirection: 'column',
    gap: 6,
  },
  field: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  },
  label: {
    flex: '0 0 68px',
    fontWeight: 600,
  },
  input: {
    flex: 1,
    minWidth: 0,
    boxSizing: 'border-box',
    height: 32,
    padding: '0 8px',
    background: '#ffffff',
    color: '#1a1a1a',
    border: '1px solid #767676',
    borderRadius: 0,
    fontFamily: 'inherit',
    fontSize: 14,
  },
  rules: {
    display: 'grid',
    gridTemplateColumns: 'auto 1fr',
    columnGap: 24,
    margin: 0,
    padding: 0,
    listStyle: 'none',
    fontSize: 13,
    lineHeight: '18px',
  },
  rule: {
    display: 'flex',
    gap: 6,
    color: '#595959',
  },
  ruleMet: {
    color: '#1a7f37',
  },
  ruleIcon: {
    flex: '0 0 14px',
    textAlign: 'center',
  },
  visuallyHidden: {
    position: 'absolute',
    width: 1,
    height: 1,
    overflow: 'hidden',
    clipPath: 'inset(50%)',
    whiteSpace: 'nowrap',
  },
  error: {
    margin: 0,
    color: '#b3261e',
    fontSize: 13,
    lineHeight: '16px',
  },
  button: {
    width: '100%',
    height: 34,
    background: BRAND_RED,
    color: '#ffffff',
    border: 'none',
    borderRadius: 0,
    cursor: 'pointer',
    fontFamily: 'inherit',
    fontSize: 14,
    fontWeight: 700,
    letterSpacing: '0.04em',
    textTransform: 'uppercase',
  },
  buttonSending: {
    opacity: 0.7,
    cursor: 'not-allowed',
  },
} satisfies Record<string, CSSProperties>

export default function SignupForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [sending, setSending] = useState(false)
  const [done, setDone] = useState(false)
  const [error, setError] = useState('')
  const rulesId = useId()

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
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
      // The email is taken, but we say so only indirectly so we don't reveal who has an account.
      setError('We couldn’t create your account. If you already have one, try signing in.')
    } else {
      setError('Something went wrong. Please try again.')
    }
  }

  return (
    <div style={styles.container}>
      <div role="status">
        {done && <p style={styles.status}>Check your inbox to confirm your account.</p>}
      </div>
      {!done && (
        <form className="signup" noValidate onSubmit={handleSubmit} style={styles.form}>
          <h3 style={styles.heading}>Create your account</h3>
          <div className="fields" style={styles.fields}>
            <label style={styles.field}>
              <span style={styles.label}>Email</span>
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
              <span style={styles.label}>Password</span>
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
          <ul id={rulesId} role="list" aria-live="polite" style={styles.rules}>
            {PASSWORD_RULES.map((rule) => {
              const met = rule.check(password)
              return (
                <li
                  key={rule.text}
                  className={met ? 'met' : undefined}
                  aria-atomic="true"
                  style={met ? { ...styles.rule, ...styles.ruleMet } : styles.rule}
                >
                  <span aria-hidden="true" style={styles.ruleIcon}>
                    {met ? '✓' : '○'}
                  </span>
                  {rule.text}
                  <span style={styles.visuallyHidden}>{met ? ', met' : ', not met'}</span>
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
            onMouseEnter={(event) => {
              event.currentTarget.style.background = BRAND_RED_HOVER
            }}
            onMouseLeave={(event) => {
              event.currentTarget.style.background = BRAND_RED
            }}
            style={sending ? { ...styles.button, ...styles.buttonSending } : styles.button}
          >
            {sending ? 'Creating account…' : 'Create account'}
          </button>
        </form>
      )}
    </div>
  )
}
