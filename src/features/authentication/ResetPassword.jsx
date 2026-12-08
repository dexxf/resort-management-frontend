import { useState } from 'react'
import Button from '../../components/Button.jsx'
import Field from '../../components/Field.jsx'

export default function ResetPassword() {
  const [sent, setSent] = useState(false)
  return (
    <>
      <div><small>ACCOUNT ACCESS</small><h1>Reset your password.</h1><p>A fresh start is one email away.</p></div>
      {sent ? (
        <div className="card form"><small>02 / CONFIRMATION</small><h3>Check your inbox.</h3><p>If an account is associated with that email, you’ll receive…</p><Button to="/sign-in">Back to sign in</Button></div>
      ) : (
        <form className="card form" onSubmit={(e) => { e.preventDefault(); setSent(true) }}>
          <small>01 / REQUEST</small><h3>Send a reset link</h3><p>Enter the email address associated with your account.</p>
          <Field label="Email address" type="email" placeholder="you@example.com" required />
          <Button>Send reset link →</Button>
          <Button to="/sign-in" variant="outline">← Back to sign in</Button>
        </form>
      )}
    </>
  )
}
