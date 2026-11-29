import { NavLink, Outlet } from 'react-router-dom'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/theory', label: 'Theory' },
  { to: '/practice', label: 'Practice' },
  { to: '/mock', label: 'Mock' },
  { to: '/progress', label: 'Progress' },
  { to: '/about', label: 'About' },
]

export function Layout() {
  return (
    <>
      <header className="site-header">
        <div className="container site-header-inner">
          <NavLink to="/" className="brand-mark">
            JLPT <span>N5</span> Trainer
          </NavLink>
          <nav className="nav-links" aria-label="Main">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.end} className={({ isActive }) => (isActive ? 'active' : undefined)}>
                {l.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>
      <main>
        <Outlet />
      </main>
      <footer className="site-footer">
        <div className="container">
          Original practice content modeled on public JLPT N5 section structure. Not affiliated with the Japan Foundation / JEES.
        </div>
      </footer>
    </>
  )
}
