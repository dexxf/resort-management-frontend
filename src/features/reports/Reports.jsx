import { Stats, Table } from '../../components/Data.jsx'
export default () => <>
  <h1>Reports &amp; analytics</h1>
  <Stats items={['RESERVATIONS|64|+8 vs. prior period','AVG. OCCUPANCY|73%|+4 pts','PAYMENTS COLLECTED|₱218,740|Deposit and final','GROSS SALES|₱243,960|Before refunds']} />
  <Table head="Channel|Gross sales|Collected|Refunds|Net" rows={['Rooms|₱209,000|₱183,780|₱4,000|₱179,780','Restaurant & bar|₱27,840|₱27,840|₱0|₱27,840','Souvenir store|₱7,120|₱7,120|₱0|₱7,120','Total|₱243,960|₱218,740|₱4,000|₱214,740']} />
</>
