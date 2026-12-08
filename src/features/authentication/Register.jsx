import { useState } from 'react'
import { Link } from 'react-router-dom'
import Button from '../../components/Button.jsx'
import Field from '../../components/Field.jsx'

export default function Register() {
  const [owner, setOwner] = useState(false)
  const tab = (isOwner, label) => (
    <Button type="button" variant={owner === isOwner ? 'primary' : 'outline'} aria-pressed={owner === isOwner} onClick={() => setOwner(isOwner)}>{label}</Button>
  )
  return (
    <>
      <div><small>JOIN ARAW &amp; TIDE</small><h1>Make yourself at home.</h1></div>
      <form className="card form" onSubmit={(e) => e.preventDefault()}>
        <div className="grid two">{tab(false, 'I’m a Guest')}{tab(true, 'I’m a Resort Owner')}</div>
        <h3>{owner ? 'Register your resort' : 'Create a guest account'}</h3>
        <Field label="Full name" placeholder={owner ? 'Mara Santos' : 'Jamie Cruz'} required />
        <Field label="Email address" type="email" placeholder={owner ? 'mara@example.com' : 'jamie@example.com'} required />
        <Field label="Username" placeholder={owner ? 'mara.santos' : 'jamie.cruz'} required />
        <Field label="Password" type="password" placeholder="At least 8 characters" minLength={8} required />
        {owner && <>
          <Field label="Resort name" placeholder="Amihan Cove" required />
          <Field label="Resort location" placeholder="San Juan, Batangas" required />
          <b>Approval required</b>
        </>}
        <Button>{owner ? 'Submit for approval →' : 'Create guest account →'}</Button>
        <p>Already have an account? <Link to="/sign-in">Sign in</Link></p>
      </form>
    </>
  )
}
