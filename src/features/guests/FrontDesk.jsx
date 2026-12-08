import Button from '../../components/Button.jsx'
import { Table } from '../../components/Data.jsx'
export default () => <>
  <h1>Check-in / check-out</h1>
  <div className="card body"><h3>Sofia Mendoza</h3><p>AT-1036 · Ocean Couple Room · Room 204 · Checked in</p></div>
  <h2>Final bill preview</h2>
  <Table head="Item|Amount" rows={['Room · 2 nights|₱8,400','Restaurant|₱1,250','Bar|₱360','Souvenir store|₱620','Deposit paid|−₱4,200','Amount to collect|₱6,430']} />
  <Button>Collect ₱6,430 &amp; check out →</Button>
</>
