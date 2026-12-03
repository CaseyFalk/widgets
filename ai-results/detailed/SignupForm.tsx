import { useRef, useState, type CSSProperties, type FormEvent } from 'react'

const EMAIL_ERROR = 'Please enter a valid email address.'
const PASSWORD_ERROR =
  'Password must be at least 10 characters and include a number, a capital letter, and a special character.'
const PASSWORD_HINT =
  'Use at least 10 characters, including a number, a capital letter, and a special character.'
const EMAIL_TAKEN_ERROR = 'An account with this email already exists.'
const GENERIC_ERROR = "We couldn't create your account. Please try again."

const BRAND_RED = '#fd4d57'
const BRAND_RED_HOVER = '#e8434d'
const ERROR_RED = '#b91c28' // The brand red is too light to read as small text on white.
const TEXT = '#1f2328'
const MUTED_TEXT = '#5b6470'
const FIELD_BORDER = '#858c96'

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/.test(email.trim())
}

function isValidPassword(password: string) {
  return (
    password.length >= 10 &&
    /\d/.test(password) &&
    /\p{Lu}/u.test(password) &&
    /[^\p{L}\p{N}\s]/u.test(password) // Accented letters and spaces don't count as special.
  )
}

const containerStyle: CSSProperties = {
  boxSizing: 'border-box',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  width: '100%',
  maxWidth: 628,
  minHeight: 254,
  padding: '8px 16px',
  background: '#fff',
  color: TEXT,
  fontFamily:
    'system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
}

const headingStyle: CSSProperties = {
  margin: '0 0 8px',
  fontSize: 20,
  lineHeight: '26px',
  fontWeight: 700,
  outline: 'none',
}

const labelStyle: CSSProperties = {
  display: 'block',
  marginBottom: 2,
  fontSize: 13,
  lineHeight: '16px',
  fontWeight: 600,
}

const inputStyle: CSSProperties = {
  boxSizing: 'border-box',
  display: 'block',
  width: '100%',
  height: 34,
  padding: '0 10px',
  border: `1px solid ${FIELD_BORDER}`,
  borderRadius: 0,
  appearance: 'none',
  background: '#fff',
  color: TEXT,
  fontFamily: 'inherit',
  fontSize: 16, // Below 16px, iOS Safari zooms the page when a field is focused.
}

const fieldMessageStyle: CSSProperties = {
  minHeight: 16,
  margin: '2px 0 4px',
  fontSize: 12,
  lineHeight: '16px',
}

export default function SignupForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [touched, setTouched] = useState({ email: false, password: false })
  const [submitting, setSubmitting] = useState(false)
  const [formError, setFormError] = useState('')
  const [created, setCreated] = useState(false)
  const [buttonHovered, setButtonHovered] = useState(false)
  const emailRef = useRef<HTMLInputElement>(null)
  const passwordRef = useRef<HTMLInputElement>(null)

  const emailValid = isValidEmail(email)
  const passwordValid = isValidPassword(password)
  const showEmailError = touched.email && !emailValid
  const showPasswordError = touched.password && !passwordValid

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submitting) return

    setTouched({ email: true, password: true })
    setFormError('')
    if (!emailValid) {
      emailRef.current?.focus()
      return
    }
    if (!passwordValid) {
      passwordRef.current?.focus()
      return
    }

    setSubmitting(true)
    try {
      const response = await fetch('/api/accounts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password }),
      })
      if (response.ok) {
        setPassword('')
        setCreated(true)
      } else {
        setFormError(response.status === 409 ? EMAIL_TAKEN_ERROR : GENERIC_ERROR)
      }
    } catch {
      setFormError(GENERIC_ERROR)
    } finally {
      setSubmitting(false)
    }
  }

  if (created) {
    return (
      <div style={containerStyle}>
        {/* The form is gone, so move focus here to tell screen reader users what happened. */}
        <h1 ref={(heading) => heading?.focus()} tabIndex={-1} style={headingStyle}>
          You're all set
        </h1>
        <p style={{ margin: 0, fontSize: 15, lineHeight: '22px' }}>
          Your account has been created.
        </p>
      </div>
    )
  }

  return (
    <form
      noValidate
      aria-labelledby="signup-heading"
      onSubmit={handleSubmit}
      style={containerStyle}
    >
      <h1 id="signup-heading" style={headingStyle}>
        Create your account
      </h1>

      <label htmlFor="signup-email" style={labelStyle}>
        Email
      </label>
      <input
        ref={emailRef}
        id="signup-email"
        name="email"
        type="email"
        autoComplete="email"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        onBlur={() => email && setTouched((t) => ({ ...t, email: true }))}
        aria-invalid={showEmailError}
        aria-describedby="signup-email-message"
        style={{ ...inputStyle, borderColor: showEmailError ? ERROR_RED : FIELD_BORDER }}
      />
      <p
        id="signup-email-message"
        aria-live="polite"
        style={{ ...fieldMessageStyle, color: ERROR_RED }}
      >
        {showEmailError && EMAIL_ERROR}
      </p>

      <label htmlFor="signup-password" style={labelStyle}>
        Password
      </label>
      <input
        ref={passwordRef}
        id="signup-password"
        name="password"
        type="password"
        autoComplete="new-password"
        required
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        onBlur={() => password && setTouched((t) => ({ ...t, password: true }))}
        aria-invalid={showPasswordError}
        aria-describedby="signup-password-message"
        style={{ ...inputStyle, borderColor: showPasswordError ? ERROR_RED : FIELD_BORDER }}
      />
      <p
        id="signup-password-message"
        aria-live="polite"
        style={{ ...fieldMessageStyle, color: showPasswordError ? ERROR_RED : MUTED_TEXT }}
      >
        {showPasswordError ? PASSWORD_ERROR : PASSWORD_HINT}
      </p>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 4 }}>
        <button
          type="submit"
          aria-busy={submitting}
          aria-disabled={submitting}
          onMouseEnter={() => setButtonHovered(true)}
          onMouseLeave={() => setButtonHovered(false)}
          style={{
            flexShrink: 0,
            minWidth: 176,
            height: 36,
            padding: '0 20px',
            border: 'none',
            borderRadius: 0,
            appearance: 'none',
            background: buttonHovered && !submitting ? BRAND_RED_HOVER : BRAND_RED,
            color: '#fff',
            fontFamily: 'inherit',
            fontSize: 14,
            fontWeight: 700,
            letterSpacing: '0.04em',
            textTransform: 'uppercase',
            cursor: submitting ? 'wait' : 'pointer',
          }}
        >
          {submitting ? 'Creating…' : 'Create account'}
        </button>
        <p
          role="alert"
          style={{ flex: 1, minWidth: 0, margin: 0, fontSize: 13, lineHeight: '16px', color: ERROR_RED }}
        >
          {formError}
        </p>
      </div>
    </form>
  )
}
