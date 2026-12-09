import Button from '../../components/Button.jsx'

export default function ChooseProfile() {
  return (
    <section className="profile-choice">
      <div>
        <small>SIGNED IN</small>
        <h1>Where would you like to go?</h1>
        <p>You can use your account as a guest and host resorts from the same login.</p>
      </div>
      <div className="grid two">
        <article className="card body profile-choice-card">
          <small>GUEST</small>
          <h2>Guest profile</h2>
          <p>View your upcoming stays, past trips, payments, and room charges.</p>
          <Button to="/trips">Continue to guest profile →</Button>
        </article>
        <article className="card body profile-choice-card">
          <small>HOST</small>
          <h2>Host profile</h2>
          <p>Manage your resort and operations. Host access requires an admin-approved resort.</p>
          <Button to="/console/overview" variant="outline">Continue to host profile →</Button>
        </article>
      </div>
    </section>
  )
}
