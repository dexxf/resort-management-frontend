import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'

const links = [
  ['overview', 'Overview', 'overview'],
  ['branches', 'Resort & branches', 'branches'],
  ['front-desk', 'Check-in / out', 'front-desk'],
  ['payments', 'Payments', 'payments'],
  ['restaurant', 'Restaurant & bar', 'restaurant'],
  ['store', 'Souvenir store', 'store'],
  ['reports', 'Reports', 'reports'],
  ['staff', 'Staff management', 'staff'],
]

const navIcons = {
  overview: <><rect x="3.5" y="3.5" width="7" height="7" rx="1.5" /><rect x="13.5" y="3.5" width="7" height="5" rx="1.5" /><rect x="13.5" y="10.5" width="7" height="10" rx="1.5" /><rect x="3.5" y="12.5" width="7" height="8" rx="1.5" /></>,
  branches: <><path d="M3 20.5h18M5.5 20V8l6.5-4 6.5 4v12M9 20v-5h6v5" /><path d="M8 9.5h.01M12 9.5h.01M16 9.5h.01" /></>,
  'front-desk': <><rect x="3.5" y="5" width="17" height="14" rx="2" /><path d="M7.5 3v4m9-4v4m-13 3h17M7.5 13h3m3 0h3m-9 3h3" /></>,
  payments: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 9h18m-14 5h4" /></>,
  restaurant: <><path d="M6 3v6m4-6v6M6 6h4m-2 3v12M16 3c-1.7 2-2.5 4-2.5 6s.8 4 2.5 5v7m0-18v11" /></>,
  store: <><path d="M4 9h16l-1 11H5L4 9Z" /><path d="m3 9 2-5h14l2 5M9 9a3 3 0 0 0 6 0" /></>,
  reports: <><path d="M4 20V10m5 10V4m5 16v-7m5 7V7m-17 14h20" /></>,
  staff: <><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20a6.5 6.5 0 0 1 13 0m1-15a3.5 3.5 0 0 1 0 6.8m1 2.2a6.5 6.5 0 0 1 4 6" /></>,
}

export default function ConsoleLayout() {
  const location = useLocation()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const sidebarToggleRef = useRef(null)
  const firstNavLinkRef = useRef(null)
  const wasOpenRef = useRef(false)
  const active = links.find(([to]) => location.pathname.endsWith(to))?.[1] || 'Owner workspace'

  useEffect(() => {
    if (!sidebarOpen) return undefined
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setSidebarOpen(false)
      }
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [sidebarOpen])

  useEffect(() => {
    if (wasOpenRef.current !== sidebarOpen) {
      if (sidebarOpen) firstNavLinkRef.current?.focus()
      else sidebarToggleRef.current?.focus()
    }
    wasOpenRef.current = sidebarOpen
  }, [sidebarOpen])

  return (
    <div className="console">
      {!sidebarOpen && (
        <button
          ref={sidebarToggleRef}
          type="button"
          className="console-sidebar-toggle"
          aria-label="Open resort operations menu"
          aria-expanded="false"
          aria-controls="console-sidebar"
          onClick={() => setSidebarOpen(true)}
        >
          <span aria-hidden="true">›</span>
        </button>
      )}
      <button
        type="button"
        className={`console-backdrop${sidebarOpen ? ' is-visible' : ''}`}
        aria-label="Close resort operations menu"
        tabIndex={-1}
        aria-hidden={!sidebarOpen}
        onClick={() => {
          setSidebarOpen(false)
        }}
      />
      <aside
        id="console-sidebar"
        className={`console-sidebar${sidebarOpen ? ' is-open' : ''}`}
        aria-label="Resort operations sidebar"
        aria-hidden={!sidebarOpen}
      >
        <Link to="/" className="brand" aria-label="Araw & Tide home">
          <i aria-hidden="true" />
          <span className="console-brand-name">Araw &amp; Tide</span>
        </Link>
        <div className="card body console-branch">
          <div className="console-branch-label"><small>CURRENT BRANCH</small><i aria-label="Active branch" /></div>
          <div className="console-branch-name">
            <span className="console-branch-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M3 20.5h18M5.5 20V8l6.5-4 6.5 4v12M9 20v-5h6v5" /><path d="M8 9.5h.01M12 9.5h.01M16 9.5h.01" /></svg></span>
            <span><b>Amihan Cove</b><small>San Juan, Batangas</small></span>
          </div>
        </div>
        <small className="console-section-title">RESORT OPERATIONS</small>
        <nav aria-label="Resort operations">
          {links.map(([to, label, icon]) => (
            <NavLink key={to} to={`/console/${to}`} ref={to === 'overview' ? firstNavLinkRef : undefined}>
              <svg className="console-nav-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">{navIcons[icon]}</svg>
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="card body profile console-profile">
          <span className="console-profile-avatar" aria-hidden="true">MS</span>
          <span className="console-profile-details"><b>Mara Santos</b><small>RESORT OWNER</small></span>
        </div>
      </aside>
      <section className="console-content">
        <header className="console-top">
          <span><b>{active.toUpperCase()}</b><span> / &nbsp; Amihan Cove, San Juan</span></span>
          <span className="row"><i className="tag">OWNER ACCESS</i><button className="btn btn-outline">Switch branch ⌄</button></span>
        </header>
        <main className="page"><Outlet /></main>
      </section>
    </div>
  )
}
