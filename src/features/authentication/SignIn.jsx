import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { useEffect } from 'react'
import Button from '../../components/Button.jsx'

export default function SignIn() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const apiUrl = (import.meta.env.VITE_API_URL || 'http://localhost:8000').replace(/\/$/, '')
  const loginResult = searchParams.get('login')
  const loginError = searchParams.get('error')
  const registered = searchParams.get('registered') === 'success'

  useEffect(() => {
    if (loginResult === 'success') navigate('/choose-profile', { replace: true })
  }, [loginResult, navigate])

  function startOAuth(provider) {
    window.location.assign(`${apiUrl}/auth/oauth/authorize/${provider}`)
  }

  return (
    <section className="auth">
      <div className="photo" />
      <div className="card form">
        <div><small>WELCOME BACK</small><h1>Good to see you.</h1><p>Sign in to manage your bookings or open your resort workspace.</p></div>
        {registered && <p role="status">Your account is ready. Sign in to continue.</p>}
        {loginResult === 'failed' && <p role="alert">Sign in failed{loginError ? ` (${loginError.replaceAll('_', ' ')})` : '. Please try again.'}</p>}
        <p>Choose a provider to securely sign in to your account.</p>
        <div className="grid two">
          <Button type="button" variant="outline" onClick={() => startOAuth('google')}>G Continue with Google</Button>
          <Button type="button" variant="outline" onClick={() => startOAuth('facebook')}>f Continue with Facebook</Button>
        </div>
        <p>New to Araw &amp; Tide? <Link to="/register">Create an account</Link></p>
        <div className="card body"><b>Signing in as an owner or staff member?</b><p className="small">Use the same sign-in. We’ll take you to the workspace for your role.</p></div>
      </div>
    </section>
  )
}
