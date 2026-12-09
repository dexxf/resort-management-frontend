import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import Button from '../../components/Button.jsx'
import Field from '../../components/Field.jsx'
import AuthProviderIcon from './AuthProviderIcon.jsx'

export default function SignIn() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const apiUrl = (import.meta.env.VITE_API_URL || 'http://localhost:8000').replace(/\/$/, '')
  const loginResult = searchParams.get('login')
  const loginError = searchParams.get('error')
  const registered = searchParams.get('registered') === 'success'
  const [passwordError, setPasswordError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (loginResult === 'success') navigate('/choose-profile', { replace: true })
  }, [loginResult, navigate])

  function startOAuth(provider) {
    window.location.assign(`${apiUrl}/auth/oauth/authorize/${provider}`)
  }

  async function signInWithPassword(event) {
    event.preventDefault()
    setPasswordError('')
    setSubmitting(true)

    try {
      const response = await fetch(`${apiUrl}/auth/password/login`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: event.currentTarget.email.value,
          password: event.currentTarget.password.value,
        }),
      })

      if (!response.ok) {
        const result = await response.json().catch(() => ({}))
        const detail = result.detail
        throw new Error(detail?.message || (typeof detail === 'string' ? detail : 'Email or password is incorrect. Please try again.'))
      }

      navigate('/choose-profile', { replace: true })
    } catch (cause) {
      setPasswordError(cause instanceof Error ? cause.message : 'We couldn’t sign you in. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="auth">
      <div className="photo" aria-hidden="true" />
      <form className="card form" onSubmit={signInWithPassword}>
        <div>
          <h1>Sign in to Araw &amp; Tide.</h1>
          <p>Manage your bookings and resort workspace.</p>
        </div>
        {registered && <p role="status">Your account is ready. Sign in to continue.</p>}
        {loginResult === 'failed' && <p role="alert">Sign in failed{loginError ? ` (${loginError.replaceAll('_', ' ')})` : '. Please try again.'}</p>}
        <div className="grid two auth-social">
          <Button type="button" variant="outline" onClick={() => startOAuth('google')}><AuthProviderIcon provider="google" />Continue with Google</Button>
          <Button type="button" variant="outline" onClick={() => startOAuth('facebook')}><AuthProviderIcon provider="facebook" />Continue with Facebook</Button>
        </div>
        <div className="auth-divider" aria-label="Or sign in with email"><span>OR</span></div>
        {passwordError && <p role="alert">{passwordError}</p>}
        <Field label="Email address" name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
        <Field label="Password" name="password" type="password" autoComplete="current-password" placeholder="Your password" required />
        <div className="auth-forgot-password"><Link to="/reset-password">Forgot password?</Link></div>
        <Button type="submit" disabled={submitting}>{submitting ? 'Signing in…' : 'Sign in →'}</Button>
        <p>New to Araw &amp; Tide? <Link to="/register">Create an account</Link></p>
      </form>
    </section>
  )
}
