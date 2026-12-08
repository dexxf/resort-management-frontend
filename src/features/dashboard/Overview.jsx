import Button from '../../components/Button.jsx'
import { Stats, Table } from '../../components/Data.jsx'
export default () => <>
  <header className="between"><div><h1>Resort overview</h1><p>A glance at today’s arrivals, rooms, and collections.</p></div><Button to="/console/reports">View reports ↗</Button></header>
  <Stats items={['CHECK-INS TODAY|12|7 still to arrive','OCCUPANCY|76%|38 of 50 rooms','COLLECTED TODAY|₱38,240|+12% vs. yesterday','PENDING BOOKINGS|6|Needs review']} />
  <div className="grid two"><section className="card body"><h3>Payment collections</h3><p>Last 7 days · daily payments · PHP</p><div className="chart-bars">{[45,62,50,76,57,84,100].map((n,i)=><i key={i} style={{height:`${n}%`}} />)}</div><div className="between"><small>Dec 2</small><small>Dec 8</small></div></section><section className="card body"><h3>Room status</h3><p>50 rooms at Amihan Cove</p><b>76% occupancy · 38 occupied</b><p>6 available · 4 cleaning · 2 reserved</p></section></div>
  <section className="card body"><header className="between"><div><h3>Today’s arrivals</h3><p>12 expected · 5 checked in · 7 still to arrive</p></div><Button to="/console/front-desk" variant="outline">Open front desk →</Button></header>
  <Table head="Guest|Room|ETA|Deposit|Status" rows={['Andre Villanueva|106 · Garden Single|2:00 PM|₱1,250|Confirmed','Ella Salvador|306 · Palm Family|2:30 PM|₱5,800|Pending','Rafi Bautista|210 · Ocean Couple|3:15 PM|₱4,200|Confirmed','Ina Velasco|212 · Ocean Couple|1:58 PM|₱4,200|Checked in']} />
  </section>
</>
