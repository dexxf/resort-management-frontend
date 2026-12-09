import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import Button from '../components/Button.jsx'
import Field from '../components/Field.jsx'
import ResortCard from '../features/rooms/ResortCard.jsx'
import { resorts } from '../features/rooms/data.js'
import DestinationCombobox from '../features/rooms/DestinationCombobox.jsx'
import StayDateFields, { DEFAULT_CHECK_IN, DEFAULT_CHECK_OUT } from '../features/rooms/StayDateFields.jsx'

const rooms = [['01 / 1 GUEST', 'Single', 'Solo escapes'], ['02 / 2 GUESTS', 'Couple', 'Time for two'], ['03 / 3–5 GUESTS', 'Family', 'Room for little ones'], ['04 / 6–10 GUESTS', 'Group', 'Better together']]
const reasons = [['Handpicked resorts', 'Independent stays worth the journey.'], ['Clear booking terms', 'See your deposit and refund policy before you pay.'], ['One place for your stay', 'Find reservations, receipts, and room charges in My Trips.']]

export default function Home() {
  const navigate = useNavigate()
  const [destination, setDestination] = useState('Batangas, Philippines')
  const [checkIn, setCheckIn] = useState(DEFAULT_CHECK_IN)
  const [checkOut, setCheckOut] = useState(DEFAULT_CHECK_OUT)
  const search = (event) => {
    event.preventDefault()
    const params = new URLSearchParams({ destination, checkIn, checkOut })
    navigate(`/resorts?${params.toString()}`)
  }
  return (
    <>
      <section className="hero">
        <div>
          <span className="tag">THE PHILIPPINES, AT YOUR PACE</span>
          <h1>A little closer<br />to the coast.</h1>
          <p>Find a resort for slow mornings, saltwater swims, and the people you want beside you.</p>
          <Button to="/resorts">Explore resorts →</Button>
        </div>
        <div className="photo" aria-label="Coastal resort" />
      </section>
      <form className="card search" onSubmit={search}>
        <DestinationCombobox value={destination} onChange={setDestination} />
        <StayDateFields checkIn={checkIn} checkOut={checkOut} onCheckInChange={setCheckIn} onCheckOutChange={setCheckOut} />
        <Field label="GUESTS" defaultValue="2 adults" />
        <Button>Search stays →</Button>
      </form>
      <div className="between">
        <div><small>01 / THE SHORTLIST</small><h2>Stay somewhere special</h2></div>
        <Button to="/resorts" variant="outline">View all resorts →</Button>
      </div>
      <div className="grid three">{resorts.map((r) => <ResortCard key={r.name} {...r} />)}</div>
      <div><small>02 / MAKE IT YOURS</small><h2>A room for every kind of trip</h2></div>
      <div className="grid four">{rooms.map(([n, t, d]) => <div className="card body" key={t}><small>{n}</small><h3>{t}</h3><p>{d}</p></div>)}</div>
      <div className="grid three">{reasons.map(([t, d]) => <div className="card body" key={t}><b>{t}</b><p>{d}</p></div>)}</div>
      <div className="grid two">
        <blockquote className="card body"><small>GUEST NOTES / ★★★★★</small><h3>“We came for the sea and stayed for the quiet. Two nights felt like a whole week away.”</h3><p className="small">— Pia R., stayed at Amihan Cove</p></blockquote>
        <div className="card body"><small>YOUR NEXT LONG WEEKEND</small><h3>Make time for the coast.</h3><div className="row"><Button to="/register">Create an account →</Button><Button to="/sign-in" variant="outline">Sign in</Button></div></div>
      </div>
    </>
  )
}
