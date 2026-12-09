import Button from '../../components/Button.jsx'
import { useSearchParams } from 'react-router-dom'
import { DEFAULT_CHECK_IN, DEFAULT_CHECK_OUT } from './StayDateFields.jsx'
const rooms=[['Garden Single','Non-AC','1 guest','1 single bed · extra mattress','2,500','Refundable'],['Ocean Couple','AC','2 guests','1 queen bed · extra mattress','4,200','Refundable'],['Palm Family','AC','3–5 guests','2 double beds · extra bed','5,800','Refundable'],['Barkada Suite','AC','6–10 guests','3 doubles · extra beds or mattresses','8,400','Non-refundable']]
function formatDate(value) {
  return new Date(`${value}T12:00:00`).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
}
function formatStay(checkIn, checkOut) {
  const start = new Date(`${checkIn}T12:00:00`)
  const end = new Date(`${checkOut}T12:00:00`)
  const nights = Math.max(1, Math.round((end - start) / 86400000))
  return `${formatDate(checkIn)} – ${formatDate(checkOut)} · ${nights} ${nights === 1 ? 'night' : 'nights'}`
}
export default function ResortDetail(){
const [searchParams] = useSearchParams()
const destination = searchParams.get('destination') || 'Batangas, Philippines'
const checkIn = searchParams.get('checkIn') || DEFAULT_CHECK_IN
const checkOut = searchParams.get('checkOut') || DEFAULT_CHECK_OUT
const guestCount = Number(searchParams.get('guests')) || 2
return <>
<header className="between"><div><small>EXPLORE / SAN JUAN, BATANGAS</small><h1>Amihan Cove</h1><p>★ 4.9 · 128 guest reviews · Beachfront resort</p></div><Button>See available rooms ↓</Button></header>
<div className="detail-gallery"><div className="photo"/><div className="detail-side"><div className="photo"/><div className="photo"/></div></div>
<div className="row">{['Beach access','Infinity pool','Restaurant & bar','Free parking','Wi-Fi'].map(x=><span className="tag" key={x}>{x}</span>)}</div>
<div className="card search"><b>DESTINATION<br/>{destination}</b><b>CHECK-IN / CHECK-OUT<br/>{formatStay(checkIn, checkOut)}</b><b>GUESTS<br/>{guestCount} {guestCount === 1 ? 'guest' : 'guests'}</b><Button>Update search →</Button></div>
<div><small>{formatStay(checkIn, checkOut).toUpperCase()}</small><h2>Rooms &amp; availability</h2><p>Select a room and review its cancellation policy before paying your deposit.</p></div>
<div className="grid four">{rooms.map(([name,ac,guests,beds,price,policy])=><article className="card" key={name}><div className="photo room-photo"/><div className="body"><div className="row"><span className="tag">{ac}</span><span className="tag">{guests}</span></div><h3>{name}</h3><p>{beds}</p><b>₱{price} / night</b><span className="tag">{policy}</span><Button to="/reserve">Reserve room →</Button></div></article>)}</div>
</>}
