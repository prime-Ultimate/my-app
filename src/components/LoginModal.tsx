import { useEffect, useState, useRef } from 'react'

type Props = { onClose: () => void; onAuthSuccess?: (user: any, token: string) => void }

export default function LoginModal({ onClose, onAuthSuccess }: Props) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [dob, setDob] = useState('')
  const [phone, setPhone] = useState('')
  const [countryCode, setCountryCode] = useState('+233')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [location, setLocation] = useState('')
  const [isRegister, setIsRegister] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const formRef = useRef<HTMLFormElement | null>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  useEffect(() => {
    // focus the first input when modal opens
    formRef.current?.querySelector('input')?.focus()
  }, [])

  function validate() {
    if (isRegister) {
      if (!firstName) {
        setError('First name is required')
        return false
      }
      if (!lastName) {
        setError('Last name is required')
        return false
      }
      if (!dob) {
        setError('Date of birth is required')
        return false
      }
      if (!phone) {
        setError('Phone is required')
        return false
      }
      // simple phone check
      const phoneRe = /^[0-9+\-() ]{6,20}$/
      if (!phoneRe.test(phone)) {
        setError('Enter a valid phone number')
        return false
      }
      if (!location) {
        setError('Location is required')
        return false
      }
      if (!confirmPassword) {
        setError('Please confirm your password')
        return false
      }
      if (password !== confirmPassword) {
        setError('Passwords do not match')
        return false
      }
    }
    if (!email) {
      setError('Email is required')
      return false
    }
    // simple email regex
    const re = /\S+@\S+\.\S+/
    if (!re.test(email)) {
      setError('Enter a valid email address')
      return false
    }
    if (!password) {
      setError('Password is required')
      return false
    }
    setError(null)
    return true
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!validate()) return
    setLoading(true)
    setError(null)
    setSuccess(null)
    try {
      const url = isRegister ? '/api/auth/register' : '/api/auth/login'
      const body = isRegister
        ? { email, password, firstName, lastName, dob, phone, location, countryCode }
        : { email, password }
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      let data: any = {}
      try {
        data = await res.json()
      } catch (e) {
        // not JSON — we'll read text if needed later
      }
      if (!res.ok) {
        let serverMsg = data?.message
        if (!serverMsg) {
          try {
            const text = await res.text()
            serverMsg = text
          } catch (_) {
            serverMsg = isRegister ? 'Registration failed' : 'Login failed'
          }
        }
        setError(serverMsg)
      } else {
        // successful register or login
        const returnedToken = data?.token
        const returnedUser = data?.user
        if (returnedToken && returnedUser) {
          if (onAuthSuccess) onAuthSuccess(returnedUser, returnedToken)
          else {
            localStorage.setItem('token', returnedToken)
            localStorage.setItem('user', JSON.stringify(returnedUser))
          }
        }
        // set a friendly message for register, then close modal (auto-sign-in)
        if (isRegister) {
          setSuccess('Account created — you are now signed in')
          setIsRegister(false)
          setPassword('')
          // close the modal after a short delay so user sees the success message
          setTimeout(() => onClose(), 650)
        } else {
          // successful login - close immediately
          onClose()
        }
      }
    } catch (err) {
      console.error('submit error', err)
      const message = err && (err as any).message ? (err as any).message : 'Network error'
      setError(message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal long">
        <header className="modal-header">
          <h4>Login to Parks Waste Management</h4>
          <button className="modal-close" onClick={onClose} aria-label="Close">✕</button>
        </header>

        <form ref={formRef} onSubmit={onSubmit} className="modal-body">
          <label className="form-row">
            <div className="form-label">Email</div>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              aria-label="Email"
            />
          </label>

          {isRegister && (
            <>
              <label className="form-row">
                <div className="form-label">First name</div>
                <input value={firstName} onChange={(e) => setFirstName(e.target.value)} placeholder="First name" />
              </label>

              <label className="form-row">
                <div className="form-label">Last name</div>
                <input value={lastName} onChange={(e) => setLastName(e.target.value)} placeholder="Last name" />
              </label>

              <label className="form-row">
                <div className="form-label">Date of birth</div>
                <input type="date" value={dob} onChange={(e) => setDob(e.target.value)} />
              </label>

              <label className="form-row">
                <div className="form-label">Phone</div>
                  <div style={{ display: 'flex', gap: 8, width: '100%' }}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <span className="sr-only">Country code</span>
                      <select
                        value={countryCode}
                        onChange={(e) => setCountryCode(e.target.value)}
                        aria-label="Country code"
                        style={{ padding: '0.45rem', borderRadius: 6, border: '1px solid rgba(0,0,0,0.12)', background: '#fff' }}
                      >
                        <option value="+233">🇬🇭 +233 Ghana</option>
                        <option value="+234">🇳🇬 +234 Nigeria</option>
                        <option value="+1">🇺🇸 +1 United States</option>
                        <option value="+44">🇬🇧 +44 United Kingdom</option>
                      </select>
                    </label>
                    <input
                      style={{ flex: 1 }}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Phone"
                      aria-label="Phone number"
                    />
                  </div>
              </label>

              <label className="form-row">
                <div className="form-label">Location</div>
                <input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Location" />
              </label>
            </>
          )}

          <label className="form-row">
            <div className="form-label">Password</div>
            <div style={{ display: 'flex', width: '100%', gap: 8 }}>
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Your password"
                aria-label="Password"
                style={{ flex: 1 }}
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword((s) => !s)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                title={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? '🙈' : '👁️'}
              </button>
            </div>
          </label>

          {isRegister && (
            <label className="form-row">
              <div className="form-label">Confirm</div>
              <div style={{ display: 'flex', width: '100%', gap: 8 }}>
                <input
                  type={showConfirm ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm password"
                  style={{ flex: 1 }}
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowConfirm((s) => !s)}
                  aria-label={showConfirm ? 'Hide confirm password' : 'Show confirm password'}
                  title={showConfirm ? 'Hide confirm password' : 'Show confirm password'}
                >
                  {showConfirm ? '🙈' : '👁️'}
                </button>
              </div>
            </label>
          )}

          {error && <div className="form-error">{error}</div>}
          {success && <div className="form-success">{success}</div>}

          <div className="form-actions">
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? (isRegister ? 'Creating...' : 'Signing in...') : (isRegister ? 'Create account' : 'Sign in')}
            </button>
            <button type="button" onClick={onClose} className="btn-link">
              Cancel
            </button>
          </div>

          <div style={{ height: 600 }} /> {/* extra space to allow long modal scrolling */}
        </form>

        <footer className="modal-footer">
          <small>
            {isRegister ? (
              <>Already have an account? <button className="btn-link" onClick={() => setIsRegister(false)}>Sign in</button></>
            ) : (
              <>Don't have an account? <button className="btn-link" onClick={() => setIsRegister(true)}>Create account</button></>
            )}
          </small>
        </footer>
      </div>
    </div>
  )
}

