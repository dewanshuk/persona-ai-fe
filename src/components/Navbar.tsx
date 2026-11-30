import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { profile } from '../data/portfolio'

type Theme = 'light' | 'dark'

export default function Navbar() {
  const [theme, setTheme] = useState<Theme>(
    () => (document.documentElement.dataset.theme as Theme) || 'light',
  )
  const [open, setOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('theme', theme)
    } catch {
      /* storage unavailable */
    }
  }, [theme])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    if (!open) return
    const onDown = (e: MouseEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('mousedown', onDown)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const dark = theme === 'dark'

  return (
    <header className="nav glass">
      <Link className="brand" to="/" aria-label={`${profile.name} home`}>
        {/* <span className="brand-mark" aria-hidden="true">{profile.initials.charAt(0)}</span> */}
        {window.location.pathname === '/chat' ? <span className="brand-name">Persona<em> AI</em></span> : <span className="brand-name">Portfolio</span>}
      </Link>

      <nav className="nav-links" aria-label="Primary">
        <NavLink to="/" end className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}>Home</NavLink>
        <NavLink to="/projects" className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}>Projects</NavLink>
        <NavLink to="/experience" className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}>Experience</NavLink>
        <NavLink to="/chat" className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}>Chat</NavLink>
      </nav>

      <div className="nav-right">
        <a
          className="nav-link resume-link"
          href={profile.resumeUrl}
          target="_blank"
          rel="noreferrer"
        >
          Resume
        </a>
        <button
          type="button"
          className="theme-toggle"
          role="switch"
          aria-checked={dark}
          aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
          onClick={() => setTheme(dark ? 'light' : 'dark')}
        >
          <span className="toggle-icon sun" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
          </span>
          <span className="toggle-icon moon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" /></svg>
          </span>
          <span className="toggle-thumb" aria-hidden="true" />
        </button>

        <div className="profile-menu" ref={menuRef}>
          <button
            type="button"
            className="avatar"
            aria-haspopup="menu"
            aria-expanded={open}
            aria-label={`${profile.name} menu`}
            onClick={() => setOpen((v) => !v)}
          >
            {profile.initials}
          </button>
          {open && (
            <div className="profile-dropdown glass" role="menu">
              <div className="profile-head">
                <strong>{profile.name}</strong>
                <span className="muted small">{profile.role}</span>
              </div>
              <button type="button" role="menuitem" onClick={() => navigate('/certifications')}>
                Certifications
              </button>
              <button type="button" role="menuitem" onClick={() => navigate('/experience')}>
                Experience
              </button>
              <button type="button" role="menuitem" onClick={() => navigate('/contact')}>
                Contact
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
