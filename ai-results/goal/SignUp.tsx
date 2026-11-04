import { useState, type ChangeEvent, type FormEvent, type ReactNode } from 'react'
import './SignUp.css'

type Values = { name: string; email: string; password: string }
type FieldName = keyof Values
type Status = 'idle' | 'submitting' | 'failed' | 'done'

const LOGIN_HREF = '/login'
const AFTER_SIGN_UP_HREF = '/'
const MIN_PASSWORD_LENGTH = 8

class EmailTakenError extends Error {}

// Stand-in until there is a backend: replace the body with the real API call,
// throwing EmailTakenError when the email is already registered and any other
// error when the request fails. The two addresses below exercise those paths.
async function createAccount({ email }: Values): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 900))
  if (email.toLowerCase() === 'taken@example.com') throw new EmailTakenError()
  if (email.toLowerCase() === 'fail@example.com') throw new Error('Request failed')
}

function validate({ name, email, password }: Values) {
  const errors: Partial<Record<FieldName, string>> = {}
  if (!name.trim()) errors.name = 'Enter your name'
  if (!email.trim()) errors.email = 'Enter your email'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    errors.email = 'Enter a valid email, like name@example.com'
  }
  if (!password) errors.password = 'Enter a password'
  else if (password.length < MIN_PASSWORD_LENGTH) {
    errors.password = `Use at least ${MIN_PASSWORD_LENGTH} characters`
  }
  return errors
}

export default function SignUp() {
  const [values, setValues] = useState<Values>({ name: '', email: '', password: '' })
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({})
  const [attempted, setAttempted] = useState(false)
  const [takenEmail, setTakenEmail] = useState<string | null>(null)
  const [status, setStatus] = useState<Status>('idle')
  const [showPassword, setShowPassword] = useState(false)

  const submitting = status === 'submitting'
  const errors = validate(values)
  const email = values.email.trim()

  function messageFor(field: FieldName): ReactNode {
    if (field === 'email' && email === takenEmail) {
      return (
        <>
          This email already has an account. <a href={LOGIN_HREF}>Log in</a>
        </>
      )
    }
    return attempted || touched[field] ? errors[field] : undefined
  }

  function fieldProps(field: FieldName) {
    return {
      id: `signup-${field}`,
      name: field,
      value: values[field],
      required: true,
      readOnly: submitting,
      'aria-invalid': messageFor(field) ? true : undefined,
      'aria-describedby': `signup-${field}-message`,
      onChange: (event: ChangeEvent<HTMLInputElement>) => {
        setValues((current) => ({ ...current, [field]: event.target.value }))
        if (status === 'failed') setStatus('idle')
      },
      // Tabbing through an empty field isn't a mistake, so only flag it once
      // something has been typed. Empty fields are reported on submit.
      onBlur: () => {
        if (values[field]) setTouched((current) => ({ ...current, [field]: true }))
      },
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submitting) return

    const form = event.currentTarget
    const focusField = (field: FieldName) => {
      const input = form.elements.namedItem(field)
      if (input instanceof HTMLInputElement) input.focus()
    }

    setAttempted(true)
    const firstInvalid = (['name', 'email', 'password'] as const).find(
      (field) => errors[field] || (field === 'email' && email === takenEmail),
    )
    if (firstInvalid) {
      focusField(firstInvalid)
      return
    }

    setShowPassword(false)
    setStatus('submitting')
    try {
      await createAccount({ name: values.name.trim(), email, password: values.password })
      setStatus('done')
    } catch (error) {
      if (error instanceof EmailTakenError) {
        setTakenEmail(email)
        setStatus('idle')
        focusField('email')
      } else {
        setStatus('failed')
      }
    }
  }

  if (status === 'done') {
    return (
      <main className="signup signup-done">
        <svg className="signup-check" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 12.5l4.5 4.5L19 7.5" />
        </svg>
        <h1 tabIndex={-1} ref={(heading) => heading?.focus()}>
          Your account is ready
        </h1>
        <p>
          You're signed up as <strong>{email}</strong>.
        </p>
        <a className="signup-button" href={AFTER_SIGN_UP_HREF}>
          Continue
        </a>
      </main>
    )
  }

  return (
    <main className="signup">
      <header className="signup-header">
        <h1>Create your account</h1>
        <p>
          Already have an account? <a href={LOGIN_HREF}>Log in</a>
        </p>
      </header>

      <form className="signup-form" onSubmit={handleSubmit} noValidate aria-busy={submitting}>
        <Field label="Name" field="name" message={messageFor('name')}>
          <input {...fieldProps('name')} type="text" autoComplete="name" maxLength={100} />
        </Field>

        <Field label="Email" field="email" message={messageFor('email')}>
          <input
            {...fieldProps('email')}
            type="email"
            autoComplete="email"
            autoCapitalize="none"
            spellCheck={false}
            maxLength={254}
          />
        </Field>

        <Field
          label="Password"
          field="password"
          message={messageFor('password')}
          hint={`At least ${MIN_PASSWORD_LENGTH} characters`}
        >
          <div className="signup-password">
            <input
              {...fieldProps('password')}
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
            />
            <button
              type="button"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              onClick={() => setShowPassword((shown) => !shown)}
            >
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>
        </Field>

        <div className="signup-actions">
          <button className="signup-button" type="submit" aria-disabled={submitting}>
            {submitting && <span className="signup-spinner" aria-hidden="true" />}
            {submitting ? 'Creating account…' : 'Create account'}
          </button>
          <p className="signup-message is-error" role="alert">
            {status === 'failed' && "We couldn't create your account. Try again."}
          </p>
        </div>
      </form>
    </main>
  )
}

type FieldProps = {
  label: string
  field: FieldName
  message: ReactNode
  hint?: string
  children: ReactNode
}

function Field({ label, field, message, hint, children }: FieldProps) {
  return (
    <div className="signup-field">
      <label htmlFor={`signup-${field}`}>{label}</label>
      {children}
      <p id={`signup-${field}-message`} className={`signup-message${message ? ' is-error' : ''}`}>
        {message ?? hint}
      </p>
    </div>
  )
}
