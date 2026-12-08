import { useState } from 'react'
import Button from '../../components/Button.jsx'
import Field from '../../components/Field.jsx'

export default function Reservation() {
  const [paid, setPaid] = useState(false)
  const [method, setMethod] = useState('Card')
  if (paid) return <div className="card form"><small>CONFIRMATION STATE</small><h3>✓ Your stay is confirmed</h3><p>Booking AT-1048 · Deposit received: ₱4,200</p><Button to="/trips">View in My Trips →</Button></div>
  return (
    <>
      <div><small>RESERVATION / AMIHAN COVE</small><h1>Reserve your stay</h1><p>A 50% deposit secures your room. Pay the remaining room balance at check-out.</p></div>
      <div className="row"><span className="tag">1 &nbsp; Review stay</span><span className="tag">2 &nbsp; Pay deposit</span><span className="tag">3 &nbsp; Confirmation</span></div>
      <div className="grid two">
        <form className="card form" onSubmit={(e) => { e.preventDefault(); setPaid(true) }}>
          <h3>Guest details</h3>
          <div className="grid two"><Field label="Full name" defaultValue="Jamie Cruz" required />
          <Field label="Email address" type="email" defaultValue="jamie@example.com" required /></div>
          <Field label="Mobile number" defaultValue="+63 917 555 0142" required />
          <hr/><h3>Payment method</h3><div className="row">{['Card','E-wallet'].map(x=><Button key={x} type="button" variant={method===x?'primary':'outline'} onClick={()=>setMethod(x)}>{method===x?'●':'○'} &nbsp; {x}</Button>)}</div>
          <Field label="Card number" placeholder="•••• •••• •••• 4821" />
          <Field label="Expiry / CVC" placeholder="MM / YY · CVC" />
          <Button>Pay ₱4,200 deposit →</Button>
          <small>You’ll receive your booking confirmation and receipt by email.</small>
        </form>
        <aside className="card form">
          <div className="photo" style={{minHeight:118,borderRadius:14}}/><span className="tag">Refundable</span><h3>Ocean Couple Room</h3><p>Dec 18–20, 2026 · 2 nights · 2 adults</p>
          <p className="between"><span>2 nights × ₱4,200</span><b>₱8,400</b></p>
          <p className="between"><span>Deposit due today (50%)</span><b>₱4,200</b></p>
          <p className="between"><span>Balance due at check-out</span><b>₱4,200</b></p>
          <hr/><small>Refund policy: 80% of the deposit is refundable if cancelled at least 72 hours before check-in. Non-refundable rates do not qualify.</small>
        </aside>
      </div>
    </>
  )
}
