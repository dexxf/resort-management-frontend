import Button from '../../components/Button.jsx'
import Field from '../../components/Field.jsx'
import { Table } from '../../components/Data.jsx'
export default () => <>
  <header className="between"><div><small>OWNER WORKSPACE / AMIHAN COVE</small><h1>Resort &amp; branches</h1><p>Manage branch details, room setup, and booking policies.</p></div><Button>Create a branch +</Button></header>
  <div className="row"><Button>Branch overview</Button><Button variant="outline">Rooms</Button><Button variant="outline">Booking policies</Button></div>
  <div className="grid two"><section className="card body"><h3>Your branches</h3><p>Switch branches to manage locations separately.</p><Table head="Branch|Location|Status|Action" rows={['Amihan Cove|San Juan, Batangas|Live|Edit','Amihan North|Lian, Batangas|Draft|Continue']} /></section>
  <form className="card form" onSubmit={e=>e.preventDefault()}><h3>Amihan Cove settings</h3><Field label="Public resort name" defaultValue="Amihan Cove"/><Field label="Contact email" type="email" defaultValue="hello@amihancove.example"/><p>Visible on booking site <b>● On</b></p><p>Accept online reservations <b>● On</b></p><Button>Save branch settings</Button></form></div>
  <form className="card form" onSubmit={e=>e.preventDefault()}><small>BRANCH SETUP / STEP 2 OF 4</small><h3>Create a branch</h3><p>Where is your resort?</p><div className="grid two"><Field label="Branch name" defaultValue="Amihan North"/><Field label="Street address" defaultValue="Matabungkay Road"/><Field label="Municipality" defaultValue="Lian"/><Field label="Province" defaultValue="Batangas"/></div><Field label="Country" defaultValue="Philippines"/><div className="between"><Button variant="outline">← Back</Button><Button>Continue to rooms →</Button></div></form>
</>
