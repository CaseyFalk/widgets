import {
  useEffect,
  useId,
  useRef,
  useState,
  type ComponentProps,
  type CSSProperties,
  type FormEvent,
  type ReactNode,
  type Ref,
} from 'react'

type FieldName = 'name' | 'email' | 'password'
type FieldErrors = Partial<Record<FieldName, string>>
type Failure = { fields: FieldErrors; form: string }

const FIELD_ORDER: FieldName[] = ['name', 'email', 'password']
const MIN_PASSWORD_LENGTH = 8
const REQUEST_TIMEOUT_MS = 15000
const PASSWORD_HINT = `At least ${MIN_PASSWORD_LENGTH} characters`
const CONNECTION_ERROR = "Can't reach the server. Please try again."
const SERVER_ERROR = 'Something went wrong. Please try again.'

const INK = '#1a1c20'
const MUTED = '#5a606b'
const LINE = '#8b909a'
const ACCENT = '#1d4ed8'
const ACCENT_HOVER = '#1e40af'
const ERROR = '#b42318'
const SUCCESS = '#15803d'

function validate(values: Record<FieldName, string>): FieldErrors {
  const errors: FieldErrors = {}
  if (!values.name) errors.name = 'Enter your name.'
  if (!values.email) errors.email = 'Enter your email address.'
  else if (!/^\S+@\S+\.\S+$/.test(values.email)) errors.email = 'Enter a valid email, like name@example.com.'
  if (!values.password) errors.password = 'Enter a password.'
  else if (values.password.length < MIN_PASSWORD_LENGTH) errors.password = `Use at least ${MIN_PASSWORD_LENGTH} characters.`
  return errors
}

function readFieldErrors(body: unknown): FieldErrors {
  const raw = (body as { errors?: unknown } | null)?.errors
  if (typeof raw !== 'object' || raw === null) return {}
  const fields: FieldErrors = {}
  for (const field of FIELD_ORDER) {
    const value = (raw as Record<string, unknown>)[field]
    const message = Array.isArray(value) ? value[0] : value
    if (typeof message === 'string' && message) fields[field] = message
  }
  return fields
}

async function describeFailure(response: Response): Promise<Failure> {
  if (response.status >= 500) return { fields: {}, form: SERVER_ERROR }
  if (response.status === 429) return { fields: {}, form: 'Too many attempts. Try again in a moment.' }

  const body: unknown = await response.json().catch(() => null)
  const fields = readFieldErrors(body)
  if (Object.keys(fields).length > 0) return { fields, form: '' }
  if (response.status === 409) return { fields: { email: 'An account with this email already exists.' }, form: '' }

  const { message, error } = (body ?? {}) as { message?: unknown; error?: unknown }
  const serverText = [message, error].find((text) => typeof text === 'string' && text)
  return { fields: {}, form: (serverText as string | undefined) ?? 'Please check your details and try again.' }
}

// Server-supplied text can be any length, so messages stop at two lines to keep the layout inside its fixed height.
function clamp(lines: number): CSSProperties {
  return {
    display: '-webkit-box',
    WebkitBoxOrient: 'vertical',
    WebkitLineClamp: lines,
    overflow: 'hidden',
    overflowWrap: 'anywhere',
  }
}

const styles = {
  root: {
    boxSizing: 'border-box',
    width: '100%',
    maxWidth: 628,
    height: 254,
    padding: '0 24px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    background: '#ffffff',
    border: '1px solid #dfe1e6',
    borderRadius: 12,
    color: INK,
    colorScheme: 'light',
    fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
  },
  heading: {
    margin: '0 0 14px',
    fontSize: 22,
    lineHeight: '28px',
    fontWeight: 650,
    letterSpacing: '-0.01em',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)',
    columnGap: 16,
    rowGap: 6,
    alignItems: 'start',
  },
  label: {
    display: 'block',
    marginBottom: 4,
    fontSize: 13,
    lineHeight: '18px',
    fontWeight: 550,
  },
  input: {
    boxSizing: 'border-box',
    display: 'block',
    width: '100%',
    height: 40,
    padding: '0 12px',
    background: '#ffffff',
    borderWidth: 1,
    borderStyle: 'solid',
    borderRadius: 8,
    color: INK,
    fontFamily: 'inherit',
    fontSize: 16,
  },
  message: {
    minHeight: 16,
    marginTop: 2,
    fontSize: 13,
    lineHeight: '16px',
  },
  toggle: {
    position: 'absolute',
    top: 1,
    right: 1,
    height: 38,
    padding: '0 12px',
    background: 'transparent',
    border: 'none',
    borderRadius: 7,
    color: ACCENT,
    fontFamily: 'inherit',
    fontSize: 13,
    fontWeight: 600,
    cursor: 'pointer',
  },
  submit: {
    display: 'block',
    width: '100%',
    height: 40,
    marginTop: 22,
    border: 'none',
    borderRadius: 8,
    color: '#ffffff',
    fontFamily: 'inherit',
    fontSize: 15,
    fontWeight: 600,
  },
} satisfies Record<string, CSSProperties>

type FieldProps = ComponentProps<'input'> & {
  label: string
  error?: string
  hint?: string
  inputRef: Ref<HTMLInputElement>
  children?: ReactNode
}

function Field({ label, error, hint, inputRef, children, ...inputProps }: FieldProps) {
  const id = useId()
  const [focused, setFocused] = useState(false)
  const message = error || hint
  const messageId = `${id}-message`

  return (
    <div style={{ minWidth: 0 }}>
      <label htmlFor={id} style={styles.label}>
        {label}
      </label>
      <div style={{ position: 'relative' }}>
        <input
          {...inputProps}
          id={id}
          ref={inputRef}
          aria-invalid={error ? true : undefined}
          aria-describedby={message ? messageId : undefined}
          onFocus={() => setFocused(true)}
          onBlur={(event) => {
            setFocused(false)
            inputProps.onBlur?.(event)
          }}
          style={{
            ...styles.input,
            ...inputProps.style,
            borderColor: error ? ERROR : focused ? ACCENT : LINE,
            outline: focused ? `2px solid ${error ? ERROR : ACCENT}` : 'none',
            outlineOffset: -1,
          }}
        />
        {children}
      </div>
      <div id={messageId} title={message} style={{ ...styles.message, ...clamp(2), color: error ? ERROR : MUTED }}>
        {message}
      </div>
    </div>
  )
}

function Success({ email }: { email: string }) {
  const headingRef = useRef<HTMLHeadingElement>(null)

  // The form that held focus is gone, so move focus here for keyboard and screen reader users.
  useEffect(() => headingRef.current?.focus(), [])

  return (
    <div role="status" style={{ ...styles.root, alignItems: 'center', textAlign: 'center' }}>
      <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true" style={{ marginBottom: 12 }}>
        <circle cx="20" cy="20" r="20" fill={SUCCESS} />
        <path d="M12 20.5l5.5 5.5L28 15" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <h1 ref={headingRef} tabIndex={-1} style={{ ...styles.heading, margin: '0 0 6px', outline: 'none' }}>
        Account created
      </h1>
      <p style={{ ...clamp(3), margin: 0, maxWidth: '100%', color: MUTED, fontSize: 15, lineHeight: '20px' }}>
        You're all set. We created an account for <strong style={{ color: INK, fontWeight: 600 }}>{email}</strong>.
      </p>
    </div>
  )
}

export default function SignupForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [submitHovered, setSubmitHovered] = useState(false)
  const [createdEmail, setCreatedEmail] = useState<string | null>(null)

  const nameRef = useRef<HTMLInputElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)
  const passwordRef = useRef<HTMLInputElement>(null)

  function showFieldErrors(fields: FieldErrors) {
    setErrors(fields)
    const refs = { name: nameRef, email: emailRef, password: passwordRef }
    const first = FIELD_ORDER.find((field) => fields[field])
    if (first) refs[first].current?.focus()
  }

  function clearError(field: FieldName) {
    setErrors((current) => ({ ...current, [field]: undefined }))
    setFormError('')
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submitting) return

    const values = { name: name.trim(), email: email.trim(), password }
    setFormError('')
    const invalid = validate(values)
    showFieldErrors(invalid)
    if (Object.keys(invalid).length > 0) return

    setSubmitting(true)
    try {
      const response = await fetch('/api/accounts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(values),
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      })
      if (response.ok) {
        setPassword('')
        setCreatedEmail(values.email)
        return
      }
      const failure = await describeFailure(response)
      setFormError(failure.form)
      showFieldErrors(failure.fields)
    } catch {
      setFormError(CONNECTION_ERROR)
    } finally {
      setSubmitting(false)
    }
  }

  if (createdEmail !== null) return <Success email={createdEmail} />

  return (
    <form noValidate onSubmit={handleSubmit} aria-busy={submitting} style={styles.root}>
      <h1 style={styles.heading}>Create your account</h1>
      <div style={styles.grid}>
        <Field
          label="Name"
          inputRef={nameRef}
          name="name"
          type="text"
          autoComplete="name"
          value={name}
          readOnly={submitting}
          error={errors.name}
          onChange={(event) => {
            setName(event.target.value)
            clearError('name')
          }}
        />
        <Field
          label="Email"
          inputRef={emailRef}
          name="email"
          type="email"
          autoComplete="email"
          autoCapitalize="none"
          spellCheck={false}
          value={email}
          readOnly={submitting}
          error={errors.email}
          onChange={(event) => {
            setEmail(event.target.value)
            clearError('email')
          }}
          onBlur={() => {
            const value = email.trim()
            if (value) setErrors((current) => ({ ...current, email: current.email ?? validate({ name, email: value, password }).email }))
          }}
        />
        <Field
          label="Password"
          inputRef={passwordRef}
          name="password"
          type={showPassword ? 'text' : 'password'}
          autoComplete="new-password"
          autoCapitalize="none"
          spellCheck={false}
          value={password}
          readOnly={submitting}
          error={errors.password}
          hint={PASSWORD_HINT}
          style={{ paddingRight: 64 }}
          onChange={(event) => {
            setPassword(event.target.value)
            clearError('password')
          }}
        >
          <button
            type="button"
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            onClick={() => setShowPassword((shown) => !shown)}
            style={styles.toggle}
          >
            {showPassword ? 'Hide' : 'Show'}
          </button>
        </Field>
        <div style={{ minWidth: 0 }}>
          <button
            type="submit"
            aria-disabled={submitting}
            onMouseEnter={() => setSubmitHovered(true)}
            onMouseLeave={() => setSubmitHovered(false)}
            style={{
              ...styles.submit,
              background: submitting ? '#4b6fd8' : submitHovered ? ACCENT_HOVER : ACCENT,
              cursor: submitting ? 'progress' : 'pointer',
            }}
          >
            {submitting ? 'Creating account…' : 'Create account'}
          </button>
          <div role="alert" title={formError} style={{ ...styles.message, ...clamp(2), color: ERROR }}>
            {formError}
          </div>
        </div>
      </div>
    </form>
  )
}
