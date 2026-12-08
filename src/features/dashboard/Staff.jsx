import Button from '../../components/Button.jsx'
import Field from '../../components/Field.jsx'
import { Table } from '../../components/Data.jsx'
export default () => <>
  <h1>Staff management</h1>
  <Table head="Name|Role|Status" rows={['Lia Reyes|Front Desk|Active','Paolo Ramos|Cashier|Active','Nico Lim|Restaurant / Bar|Active','Ana Flores|Inventory|Active','Emil Torres|Reports|Invited','Bea Aquino|Front Desk|Inactive']} />
  <form className="card form" onSubmit={(e) => { e.preventDefault(); e.target.reset() }}><h3>Invite a team member</h3><Field label="Work email" type="email" placeholder="name@example.com" required /><Button>Send invitation →</Button></form>
</>
