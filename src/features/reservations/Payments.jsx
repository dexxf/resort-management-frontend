import { Stats, Table } from '../../components/Data.jsx'
export default () => <>
  <h1>Payment management</h1>
  <Stats items={['COLLECTED TODAY|₱38,240|12 transactions','DEPOSITS COLLECTED|₱21,000|5 bookings','OUTSTANDING|₱26,430|8 open balances']} />
  <Table head="Guest / booking|Room|Total|Paid|Balance|Status" rows={['Sofia Mendoza · AT-1036|204|₱10,630|₱4,200|₱6,430|Partially paid','Jamie Cruz · AT-1048|—|₱8,400|₱4,200|₱4,200|Partially paid','Andre Villanueva · AT-1041|106|₱2,500|₱1,250|₱1,250|Partially paid','Paula Tan · AT-1038|118|₱3,800|₱0|₱3,800|Unpaid','Mica Chua · AT-1032|305|₱9,200|₱9,200|₱0|Fully paid','Leo Ong · AT-1029|211|₱5,400|₱5,400|₱0|Fully paid']} />
</>
