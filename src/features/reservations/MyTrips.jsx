import Button from '../../components/Button.jsx'
import './MyTrips.css'

const pastTrips = [
  { resort: 'Luntian Palms', dates: 'Oct 23–25, 2026', room: 'Garden Family Room', status: 'Checked out', tone: 'complete', initials: 'LP' },
  { resort: 'Sikad Shore', dates: 'Nov 14–16, 2026', room: 'Ocean Couple Room', status: 'Cancelled', tone: 'cancelled', initials: 'SS' },
]

export default function MyTrips() {
  return (
    <>
      <div><small>GUEST ACCOUNT / JAMIE CRUZ</small><h1>My trips</h1><p>Your stays, payments, and room charges, all together.</p></div>
      <div className="card body"><small>UP NEXT · In 10 days</small><h3>Amihan Cove</h3><p>Dec 18–20, 2026 · Ocean Couple Room · 2 adults</p></div>
      <div className="grid two">
        <div className="card body"><span>Partially paid</span><h3>₱4,200</h3><p>Remaining balance for Amihan Cove</p></div>
        <div className="card body"><b>Room charges</b><p>Restaurant &amp; bar ₱0 · Souvenir store ₱0</p><small>Room charging becomes available at check-in.</small></div>
      </div>
      <section className="trip-history" aria-labelledby="trip-history-heading">
        <header className="trip-history-header">
          <div>
            <small>YOUR TRAVEL JOURNAL</small>
            <h2 id="trip-history-heading">Past trips</h2>
            <p>Stays and reservations from your time away.</p>
          </div>
          <div className="trip-history-count" aria-label={`${pastTrips.length} past trips`}>
            <b>{String(pastTrips.length).padStart(2, '0')}</b>
            <span>IN YOUR JOURNAL</span>
          </div>
        </header>
        <div className="trip-history-grid">
          {pastTrips.map((trip) => (
            <article className={`trip-history-card trip-history-card--${trip.tone}`} key={trip.resort}>
              <div className="trip-history-art" aria-hidden="true">
                <span className="trip-history-art-label">ARAW &amp; TIDE</span>
                <b>{trip.initials}</b>
                <span className="trip-history-art-caption">TRIP JOURNAL</span>
              </div>
              <div className="trip-history-content">
                <div className="trip-history-title-row">
                  <div>
                    <small>{trip.tone === 'complete' ? 'PAST STAY' : 'RESERVATION'}</small>
                    <h3>{trip.resort}</h3>
                  </div>
                  <span className={`trip-history-status trip-history-status--${trip.tone}`}>
                    {trip.tone === 'complete' ? (
                      <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3.5 8.2 2.8 2.7 6.2-6" /></svg>
                    ) : (
                      <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4.5 4.5 7 7m0-7-7 7" /></svg>
                    )}
                    {trip.status}
                  </span>
                </div>
                <div className="trip-history-details">
                  <div className="trip-history-detail">
                    <svg viewBox="0 0 20 20" aria-hidden="true"><rect x="3" y="4.5" width="14" height="13" rx="2" /><path d="M6.5 2.5v4m7-4v4M3 8h14" /></svg>
                    <div><small>DATES</small><b>{trip.dates}</b></div>
                  </div>
                  <div className="trip-history-detail">
                    <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 16V5m0 8h14v3M3 10h5a3 3 0 0 1 3 3m0 0V8a2 2 0 0 1 2-2h1a3 3 0 0 1 3 3v4" /></svg>
                    <div><small>ROOM</small><b>{trip.room}</b></div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <Button to="/resorts">Explore resorts</Button>
    </>
  )
}
