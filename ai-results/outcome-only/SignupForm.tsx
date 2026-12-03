import { useId, useRef, useState } from 'react'
import type { CSSProperties } from 'react'

const TEXT_COLOR = '#1a1a1a'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const graphemes = new Intl.Segmenter(undefined, { granularity: 'grapheme' })

const PASSWORD_RULES: { text: string; isMet: (password: string) => boolean }[] = [
  { text: 'At least 10 characters', isMet: (p) => [...graphemes.segment(p)].length >= 10 },
  { text: 'At least one number', isMet: (p) => /[0-9]/.test(p) },
  { text: 'At least one capital letter', isMet: (p) => /[A-Z]/.test(p) },
  { text: 'At least one special character (!@#$%^&*)', isMet: (p) => /[!@#$%^&*]/.test(p) },
]

type Field = 'email' | 'password'

// `attempt` changes on every failed submit, so a repeated message still gets a
// new DOM node inside the alert region and is announced again.
type FormError = { message: string; field: Field | null; attempt: number }

export default function SignupForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<FormError | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [created, setCreated] = useState(false)
  const [hovered, setHovered] = useState(false)
  const inFlight = useRef(false)

  const id = useId()
  const emailId = `${id}-email`
  const passwordId = `${id}-password`
  const rulesId = `${id}-rules`
  const errorId = `${id}-error`

  function fail(message: string, field: Field | null) {
    setError((previous) => ({ message, field, attempt: (previous?.attempt ?? 0) + 1 }))
  }

  async function submit() {
    if (inFlight.current) return

    if (!EMAIL_PATTERN.test(email)) {
      fail('Please enter a valid email address.', 'email')
      return
    }
    if (!PASSWORD_RULES.every((rule) => rule.isMet(password))) {
      fail(
        'Password must be at least 10 characters and include a number, a capital letter, and a special character.',
        'password',
      )
      return
    }

    inFlight.current = true
    setSubmitting(true)
    setError(null)
    try {
      const response = await fetch('/api/accounts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })
      if (response.ok) {
        setCreated(true)
      } else if (response.status === 409) {
        fail('We couldn’t create your account. If you already have one, try signing in.', 'email')
      } else {
        fail('Something went wrong. Please try again.', null)
      }
    } catch {
      fail('Something went wrong. Please try again.', null)
    } finally {
      inFlight.current = false
      setSubmitting(false)
    }
  }

  const emailHasError = error?.field === 'email'
  const passwordHasError = error?.field === 'password'

  return (
    <div style={rootStyle}>
      {!created && (
        <form
          noValidate
          onSubmit={(event) => {
            event.preventDefault()
            void submit()
          }}
        >
          <h1 style={headingStyle}>Create your account</h1>

          <div style={rowsStyle}>
            <div style={rowStyle}>
              <label htmlFor={emailId} style={labelStyle}>
                Email
              </label>
              {/* type="email" would make browsers strip surrounding whitespace from
                  the value, and that whitespace has to fail validation. */}
              <input
                id={emailId}
                type="text"
                inputMode="email"
                autoComplete="email"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                aria-invalid={emailHasError || undefined}
                aria-describedby={emailHasError ? errorId : undefined}
                style={inputStyle}
              />
            </div>
            <div style={rowStyle}>
              <label htmlFor={passwordId} style={labelStyle}>
                Password
              </label>
              <input
                id={passwordId}
                type="password"
                autoComplete="new-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                aria-invalid={passwordHasError || undefined}
                aria-describedby={passwordHasError ? `${errorId} ${rulesId}` : rulesId}
                style={inputStyle}
              />
            </div>
          </div>

          {/* role="list" keeps list semantics in Safari, which drops them with list-style: none. */}
          <ul id={rulesId} role="list" style={rulesStyle}>
            {PASSWORD_RULES.map((rule) => {
              const met = rule.isMet(password)
              return (
                <li key={rule.text} aria-live="polite" aria-atomic="true" style={ruleStyle}>
                  <span aria-hidden="true" style={{ ...markStyle, color: met ? '#1a7f37' : '#595959' }}>
                    {met ? '✓' : '○'}
                  </span>
                  <span style={ruleTextStyle}>
                    {rule.text}
                    <span style={visuallyHiddenStyle}>{met ? ', met' : ', not met'}</span>
                  </span>
                </li>
              )
            })}
          </ul>

          {/* Stays mounted so that errors added to it are announced as live changes. */}
          <div role="alert">
            {error && (
              <div key={error.attempt} id={errorId} style={errorStyle}>
                {error.message}
              </div>
            )}
          </div>

          <button
            type="submit"
            aria-disabled={submitting || undefined}
            onPointerEnter={(event) => setHovered(event.pointerType !== 'touch')}
            onPointerLeave={() => setHovered(false)}
            style={{
              ...buttonStyle,
              backgroundColor: hovered && !submitting ? '#e8434d' : '#fd4d57',
              opacity: submitting ? 0.7 : 1,
              cursor: submitting ? 'not-allowed' : 'pointer',
            }}
          >
            {submitting ? 'CREATING ACCOUNT…' : 'CREATE ACCOUNT'}
          </button>
        </form>
      )}

      {/* Stays mounted so that the success message is announced as a status update. */}
      <div role="status" style={successStyle}>
        {created && 'Check your inbox to confirm your account.'}
      </div>
    </div>
  )
}

const rootStyle: CSSProperties = {
  boxSizing: 'border-box',
  width: '100%',
  padding: 10,
  backgroundColor: '#ffffff',
  color: TEXT_COLOR,
  colorScheme: 'light',
  fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
  fontSize: 14,
  lineHeight: '20px',
}

const headingStyle: CSSProperties = {
  margin: '0 0 8px',
  fontSize: 18,
  fontWeight: 700,
}

const rowsStyle: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: 6,
  marginBottom: 8,
}

const rowStyle: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
}

const labelStyle: CSSProperties = {
  flex: '0 0 68px',
  fontWeight: 600,
}

const inputStyle: CSSProperties = {
  flex: '1 1 0',
  minWidth: 0,
  boxSizing: 'border-box',
  height: 32,
  margin: 0,
  padding: '0 8px',
  appearance: 'none',
  backgroundColor: '#ffffff',
  border: '1px solid #767676',
  borderRadius: 0,
  color: TEXT_COLOR,
  fontFamily: 'inherit',
  fontSize: 14,
}

const rulesStyle: CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)',
  columnGap: 24,
  margin: '0 0 8px',
  padding: 0,
  listStyle: 'none',
  fontSize: 13,
  lineHeight: '18px',
}

const ruleStyle: CSSProperties = {
  display: 'flex',
  gap: 6,
}

const markStyle: CSSProperties = {
  flex: '0 0 14px',
  textAlign: 'center',
}

const ruleTextStyle: CSSProperties = {
  flex: '1 1 0',
  minWidth: 0,
}

// Plain inline text rather than the usual position: absolute box, which browsers
// read with a stray space before the comma ("characters , met").
const visuallyHiddenStyle: CSSProperties = {
  fontSize: 1,
  lineHeight: 0,
  opacity: 0,
}

const errorStyle: CSSProperties = {
  marginBottom: 8,
  color: '#b3261e',
  fontSize: 13,
  lineHeight: '16px',
}

const buttonStyle: CSSProperties = {
  display: 'block',
  boxSizing: 'border-box',
  width: '100%',
  height: 34,
  margin: 0,
  padding: 0,
  border: 'none',
  borderRadius: 0,
  color: '#ffffff',
  fontFamily: 'inherit',
  fontSize: 14,
  fontWeight: 700,
  letterSpacing: '0.04em',
}

const successStyle: CSSProperties = {
  fontSize: 16,
  lineHeight: '24px',
}
