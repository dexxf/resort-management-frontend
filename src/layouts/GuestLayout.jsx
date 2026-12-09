import { Link, NavLink, Outlet } from 'react-router-dom'
import Button from '../components/Button.jsx'

const Brand = () => <Link to="/" className="brand"><i />Araw &amp; Tide</Link>

export default function GuestLayout() {
  return (
    <>
      <header className="bar guest-header">
        <Brand />
        <nav className="row"><NavLink to="/resorts">Explore resorts</NavLink><NavLink to="/trips">My trips</NavLink></nav>
        <div className="row"><Link to="/sign-in">Sign in</Link><Button to="/register">Create an account</Button></div>
      </header>
      <main className="page"><Outlet /></main>
      <footer className="bar"><Brand /><span>Thoughtfully chosen stays across the Philippines.</span><span>Help center · Terms · Privacy</span></footer>
    </>
  )
}
