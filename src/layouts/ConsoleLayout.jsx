import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { Link } from 'react-router-dom'
const links = [['overview','Overview'],['branches','Resort & branches'],['front-desk','Check-in / out'],['payments','Payments'],['restaurant','Restaurant & bar'],['store','Souvenir store'],['reports','Reports'],['staff','Staff management']]
export default function ConsoleLayout() {
  const location = useLocation()
  const active = links.find(([to]) => location.pathname.endsWith(to))?.[1] || 'Owner workspace'
  return (
    <div className="console">
      <aside><Link to="/" className="brand"><i/>Araw &amp; Tide</Link><div className="card body"><small>CURRENT BRANCH</small><b>Amihan Cove ⌄</b></div><small>RESORT OPERATIONS</small><nav>{links.map(([to, t]) => <NavLink key={to} to={`/console/${to}`}>{t}</NavLink>)}</nav><div className="card body profile"><b>Mara Santos</b><small>RESORT OWNER</small></div><small>‹ &nbsp; Collapse sidebar</small></aside>
      <section className="console-content"><header className="console-top"><span><b>{active.toUpperCase()}</b><span> / &nbsp; Amihan Cove, San Juan</span></span><span className="row"><i className="tag">OWNER ACCESS</i><button className="btn btn-outline">Switch branch ⌄</button></span></header><main className="page"><Outlet /></main></section>
    </div>
  )
}
