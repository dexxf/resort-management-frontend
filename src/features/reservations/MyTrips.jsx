import Button from '../../components/Button.jsx'

export default function MyTrips() {
  return (
    <>
      <div><small>GUEST ACCOUNT / JAMIE CRUZ</small><h1>My trips</h1><p>Your stays, payments, and room charges, all together.</p></div>
      <div className="card body"><small>UP NEXT · In 10 days</small><h3>Amihan Cove</h3><p>Dec 18–20, 2026 · Ocean Couple Room · 2 adults</p></div>
      <div className="grid two">
        <div className="card body"><span>Partially paid</span><h3>₱4,200</h3><p>Remaining balance for Amihan Cove</p></div>
        <div className="card body"><b>Room charges</b><p>Restaurant &amp; bar ₱0 · Souvenir store ₱0</p><small>Room charging becomes available at check-in.</small></div>
      </div>
      <h2>Past trips</h2>
      {[['Luntian Palms', 'Oct 23–25, 2026 · Garden Family Room', 'Checked out'], ['Sikad Shore', 'Nov 14–16, 2026 · Ocean Couple Room', 'Cancelled']].map(([n, d, s]) => (
        <div className="card body between" key={n}><div><h3>{n}</h3><p>{d}</p></div><span className="tag">{s}</span></div>
      ))}
      <Button to="/resorts">Explore resorts</Button>
    </>
  )
}
