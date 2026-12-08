import { Link } from 'react-router-dom'
import Button from '../../components/Button.jsx'
import Field from '../../components/Field.jsx'

export default function SignIn() {
  return (
    <section className="auth">
      <div className="photo" />
      <form className="card form" onSubmit={(e) => e.preventDefault()}>
        <div><small>WELCOME BACK</small><h1>Good to see you.</h1><p>Sign in to manage your bookings or open your resort workspace.</p></div>
        <Field label="Username" placeholder="Enter your username" required />
        <Field label="Password" type="password" placeholder="Enter your password" required />
        <Link to="/reset-password">Forgot password?</Link>
        <Button>Sign in →</Button>
        <hr />
        <div className="grid two"><Button type="button" variant="outline">G Continue with Google</Button><Button type="button" variant="outline">f Continue with Facebook</Button></div>
        <p>New to Araw &amp; Tide? <Link to="/register">Create an account</Link></p>
        <div className="card body"><b>Signing in as an owner or staff member?</b><p className="small">Use the same sign-in. We’ll take you to the workspace for your role.</p></div>
      </form>
    </section>
  )
}
