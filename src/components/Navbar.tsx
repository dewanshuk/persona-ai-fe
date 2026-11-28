import { useEffect, useState } from 'react'

type Theme = 'light' | 'dark'

export default function Navbar() {
  const [theme, setTheme] = useState<Theme>(
    () => (document.documentElement.dataset.theme as Theme) || 'light',
  )

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('theme', theme)
    } catch {
      /* storage unavailable */
    }
  }, [theme])

  const dark = theme === 'dark'

  return (
    <header className="nav glass">
      <a className="brand" href="/chat" aria-label="Divyanshu's Persona AI home">
        <span className="brand-mark" aria-hidden="true">D</span>
        <span className="brand-name">Persona<em> AI</em></span>
      </a>
      <div className="nav-right">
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
        <span className="avatar" role="img" aria-label="Divyanshu profile">DK</span>
      </div>
    </header>
  )
}
