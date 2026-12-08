const split = (s) => s.split('|')
export const Stats = ({ items }) => <div className="stats">{items.map((s) => { const [a, b, c] = split(s); return <div className="card body" key={a}><small>{a}</small><h3>{b}</h3><span className="tag">{c}</span></div> })}</div>
export const Table = ({ head, rows }) => (
  <div className="card scroll"><table>
    <thead><tr>{split(head).map((h) => <th key={h}>{h}</th>)}</tr></thead>
    <tbody>{rows.map((r) => <tr key={r}>{split(r).map((c, i) => <td key={i}>{c}</td>)}</tr>)}</tbody>
  </table></div>
)
