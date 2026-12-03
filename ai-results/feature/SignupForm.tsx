import { useEffect, useId, useRef, useState } from 'react'
import type { CSSProperties, FormEvent } from 'react'

const INK = '#111827'
const MUTED = '#4b5563'
const BORDER = '#6b7280'
const ACCENT = '#1d4ed8'
const ACCENT_HOVER = '#1e40af'
const ERROR = '#b91c1c'
const SUCCESS = '#15803d'

const PASSWORD_RULES = [
  { label: '8+ characters', isMet: (value: string) => [...value].length >= 8 },
  { label: 'A letter', isMet: (value: string) => /\p{L}/u.test(value) },
  { label: 'A number', isMet: (value: string) => /\p{N}/u.test(value) },
]

const REQUEST_TIMEOUT_MS = 15_000

function getEmailError(email: string): string | null {
  const trimmed = email.trim()
  if (!trimmed) return 'Enter your email address.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
    return 'Enter a valid email address, like name@example.com.'
  }
  return null
}

function getPasswordError(password: string): string | null {
  if (!password) return 'Enter a password.'
  if (!PASSWORD_RULES.every((rule) => rule.isMet(password))) {
    return "Password doesn't meet all requirements."
  }
  return null
}

function getResponseErrorMessage(status: number): string {
  if (status === 400 || status === 422) {
    return "We couldn't create your account with those details. Check them and try again."
  }
  if (status === 429) return 'Too many attempts. Wait a moment and try again.'
  return 'Something went wrong on our end. Please try again.'
}

export default function SignupForm() {
  const id = useId()
  const emailRef = useRef<HTMLInputElement>(null)
  const passwordRef = useRef<HTMLInputElement>(null)
  const successHeadingRef = useRef<HTMLHeadingElement>(null)

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [touched, setTouched] = useState({ email: false, password: false })
  const [focusedField, setFocusedField] = useState<'email' | 'password' | null>(null)
  const [takenEmail, setTakenEmail] = useState<string | null>(null)
  const [formError, setFormError] = useState<string | null>(null)
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle')
  const [isSubmitHovered, setIsSubmitHovered] = useState(false)

  const isSubmitting = status === 'submitting'
  const isSuccess = status === 'success'

  useEffect(() => {
    if (isSuccess) successHeadingRef.current?.focus()
  }, [isSuccess])

  const emailError =
    getEmailError(email) ??
    (email.trim() === takenEmail ? 'An account with this email already exists.' : null)
  const passwordError = getPasswordError(password)
  const visibleEmailError = touched.email ? emailError : null
  const visiblePasswordError = touched.password ? passwordError : null

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    if (isSubmitting) return

    setTouched({ email: true, password: true })
    setFormError(null)

    if (emailError) {
      emailRef.current?.focus()
      return
    }
    if (passwordError) {
      passwordRef.current?.focus()
      return
    }

    const submittedEmail = email.trim()
    setStatus('submitting')
    setShowPassword(false)

    try {
      const response = await fetch('/api/accounts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: submittedEmail, password }),
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      })

      if (response.ok) {
        setPassword('')
        setStatus('success')
        return
      }

      setStatus('idle')
      if (response.status === 409) {
        setTakenEmail(submittedEmail)
        emailRef.current?.focus()
      } else {
        setFormError(getResponseErrorMessage(response.status))
      }
    } catch {
      setStatus('idle')
      setFormError("We couldn't reach the server. Check your connection and try again.")
    }
  }

  if (isSuccess) {
    return (
      <div style={rootStyle}>
        <h1 ref={successHeadingRef} tabIndex={-1} style={{ ...headingStyle, outline: 'none' }}>
          Account created
        </h1>
        <p style={successTextStyle}>You're all set. Your account is registered to:</p>
        <p style={successEmailStyle} title={email.trim()}>
          {email.trim()}
        </p>
      </div>
    )
  }

  const emailErrorId = `${id}-email-error`
  const passwordRulesId = `${id}-password-rules`
  const passwordErrorId = `${id}-password-error`

  return (
    <form noValidate onSubmit={handleSubmit} style={rootStyle}>
      <h1 style={headingStyle}>Create your account</h1>

      <div style={fieldsStyle}>
        <div style={{ minWidth: 0 }}>
          <label htmlFor={`${id}-email`} style={labelStyle}>
            Email
          </label>
          <input
            ref={emailRef}
            id={`${id}-email`}
            type="email"
            name="email"
            autoComplete="email"
            autoCapitalize="none"
            spellCheck={false}
            required
            readOnly={isSubmitting}
            value={email}
            aria-invalid={Boolean(visibleEmailError)}
            aria-describedby={emailErrorId}
            onChange={(event) => {
              setEmail(event.target.value)
              setFormError(null)
            }}
            onFocus={() => setFocusedField('email')}
            onBlur={() => {
              setFocusedField(null)
              if (email) setTouched((current) => ({ ...current, email: true }))
            }}
            style={getInputStyle(Boolean(visibleEmailError), focusedField === 'email')}
          />
          <div style={messageAreaStyle}>
            <div id={emailErrorId} aria-live="polite" style={errorTextStyle}>
              {visibleEmailError}
            </div>
          </div>
        </div>

        <div style={{ minWidth: 0 }}>
          <label htmlFor={`${id}-password`} style={labelStyle}>
            Password
          </label>
          <div style={{ position: 'relative' }}>
            <input
              ref={passwordRef}
              id={`${id}-password`}
              type={showPassword ? 'text' : 'password'}
              name="password"
              autoComplete="new-password"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              required
              readOnly={isSubmitting}
              value={password}
              aria-invalid={Boolean(visiblePasswordError)}
              aria-describedby={`${passwordRulesId} ${passwordErrorId}`}
              onChange={(event) => {
                setPassword(event.target.value)
                setFormError(null)
              }}
              onFocus={() => setFocusedField('password')}
              onBlur={(event) => {
                setFocusedField(null)
                // Reaching for Show/Hide isn't leaving the field, so it shouldn't flag errors yet.
                const isMovingToToggle = event.relatedTarget?.getAttribute('data-password-toggle')
                if (password && !isMovingToToggle) {
                  setTouched((current) => ({ ...current, password: true }))
                }
              }}
              style={{
                ...getInputStyle(Boolean(visiblePasswordError), focusedField === 'password'),
                paddingRight: 64,
              }}
            />
            <button
              type="button"
              data-password-toggle="true"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              onClick={() => setShowPassword((current) => !current)}
              style={toggleStyle}
            >
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>
          <div style={messageAreaStyle}>
            <ul id={passwordRulesId} style={rulesStyle}>
              {PASSWORD_RULES.map((rule) => {
                const isMet = rule.isMet(password)
                const isFailing = !isMet && Boolean(visiblePasswordError)
                return (
                  <li
                    key={rule.label}
                    style={{ color: isMet ? SUCCESS : isFailing ? ERROR : MUTED, whiteSpace: 'nowrap' }}
                  >
                    <span aria-hidden="true">{isMet ? '✓' : isFailing ? '✕' : '○'} </span>
                    {rule.label}
                    <span style={visuallyHiddenStyle}>{isMet ? ' (met)' : ' (not met)'}</span>
                  </li>
                )
              })}
            </ul>
            <div id={passwordErrorId} aria-live="polite" style={errorTextStyle}>
              {visiblePasswordError}
            </div>
          </div>
        </div>
      </div>

      <div style={footerStyle}>
        <button
          type="submit"
          aria-disabled={isSubmitting}
          onMouseEnter={() => setIsSubmitHovered(true)}
          onMouseLeave={() => setIsSubmitHovered(false)}
          style={{
            ...submitStyle,
            background: isSubmitHovered && !isSubmitting ? ACCENT_HOVER : ACCENT,
            cursor: isSubmitting ? 'progress' : 'pointer',
          }}
        >
          {isSubmitting ? 'Creating account…' : 'Create account'}
        </button>
        <div role="alert" style={{ ...errorTextStyle, flex: '1 1 200px', minWidth: 0 }}>
          {formError}
        </div>
      </div>
    </form>
  )
}

function getInputStyle(isInvalid: boolean, isFocused: boolean): CSSProperties {
  const color = isInvalid ? ERROR : ACCENT
  return {
    display: 'block',
    boxSizing: 'border-box',
    width: '100%',
    height: 38,
    padding: '0 10px',
    border: `1px solid ${isInvalid ? ERROR : BORDER}`,
    borderRadius: 6,
    background: '#ffffff',
    color: INK,
    font: 'inherit',
    fontSize: 16,
    outline: isFocused ? `2px solid ${color}` : 'none',
    outlineOffset: -1,
  }
}

const rootStyle: CSSProperties = {
  boxSizing: 'border-box',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  width: '100%',
  minHeight: 254,
  padding: '12px 24px',
  background: '#ffffff',
  color: INK,
  colorScheme: 'light',
  fontFamily:
    'system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
}

const headingStyle: CSSProperties = {
  margin: 0,
  fontSize: 20,
  lineHeight: '28px',
  fontWeight: 650,
}

const fieldsStyle: CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
  columnGap: 16,
  marginTop: 12,
}

const labelStyle: CSSProperties = {
  display: 'block',
  marginBottom: 4,
  fontSize: 14,
  lineHeight: '18px',
  fontWeight: 600,
}

const messageAreaStyle: CSSProperties = {
  minHeight: 34,
  marginTop: 4,
  fontSize: 13,
  lineHeight: '17px',
}

const errorTextStyle: CSSProperties = {
  color: ERROR,
  fontSize: 13,
  lineHeight: '17px',
}

const rulesStyle: CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  columnGap: 12,
  margin: 0,
  padding: 0,
  listStyle: 'none',
}

const visuallyHiddenStyle: CSSProperties = {
  position: 'absolute',
  width: 1,
  height: 1,
  margin: -1,
  padding: 0,
  overflow: 'hidden',
  clipPath: 'inset(50%)',
  whiteSpace: 'nowrap',
}

const toggleStyle: CSSProperties = {
  position: 'absolute',
  top: 1,
  right: 1,
  height: 36,
  width: 56,
  padding: 0,
  border: 'none',
  borderRadius: 5,
  background: 'transparent',
  color: ACCENT,
  font: 'inherit',
  fontSize: 13,
  fontWeight: 600,
  cursor: 'pointer',
}

const footerStyle: CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: '8px 16px',
  marginTop: 8,
}

const submitStyle: CSSProperties = {
  flex: '0 0 auto',
  width: 168,
  height: 40,
  padding: 0,
  border: 'none',
  borderRadius: 6,
  color: '#ffffff',
  font: 'inherit',
  fontSize: 15,
  fontWeight: 600,
}

const successTextStyle: CSSProperties = {
  margin: '8px 0 0',
  color: MUTED,
  fontSize: 15,
  lineHeight: '22px',
}

const successEmailStyle: CSSProperties = {
  margin: '2px 0 0',
  overflow: 'hidden',
  fontSize: 15,
  lineHeight: '22px',
  fontWeight: 600,
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
}
