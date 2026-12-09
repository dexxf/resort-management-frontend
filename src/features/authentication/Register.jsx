import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Button from '../../components/Button.jsx'
import Field from '../../components/Field.jsx'
import AuthProviderIcon from './AuthProviderIcon.jsx'

export default function Register() {
  const navigate = useNavigate()
  const apiUrl = (import.meta.env.VITE_API_URL || 'http://localhost:8000').replace(/\/$/, '')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  function startOAuth(provider) {
    window.location.assign(`${apiUrl}/auth/oauth/authorize/${provider}`)
  }

  async function register(event) {
    event.preventDefault()
    setError('')
    setSubmitting(true)

    try {
      const response = await fetch(`${apiUrl}/auth/password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: event.currentTarget.email.value,
          password: event.currentTarget.password.value,
        }),
      })

      if (!response.ok) {
        const result = await response.json().catch(() => ({}))
        throw new Error(result.detail?.message || 'We couldn’t create your account. Please try again.')
      }

      navigate('/sign-in?registered=success', { replace: true })
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'We couldn’t create your account. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="auth">
      <div className="photo" aria-hidden="true" />
      <form className="card form" onSubmit={register}>
        <div>
          <small>JOIN ARAW &amp; TIDE</small>
          <h1>Create your account.</h1>
          <p>Use one account to book stays. You can apply to host a resort later; hosting access requires admin approval.</p>
        </div>
        <div className="grid two auth-social">
          <Button type="button" variant="outline" onClick={() => startOAuth('google')}><AuthProviderIcon provider="google" />Sign up with Google</Button>
          <Button type="button" variant="outline" onClick={() => startOAuth('facebook')}><AuthProviderIcon provider="facebook" />Sign up with Facebook</Button>
        </div>
        <div className="auth-divider" aria-label="Or sign up with email"><span>OR</span></div>
        {error && <p role="alert">{error}</p>}
        <Field label="Email address" name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
        <Field label="Password" name="password" type="password" autoComplete="new-password" placeholder="At least 8 characters" minLength={8} required />
        <Button type="submit" disabled={submitting}>{submitting ? 'Creating account…' : 'Create account →'}</Button>
        <p>Already have an account? <Link to="/sign-in">Sign in</Link></p>
      </form>
    </section>
  )
}
