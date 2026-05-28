import { Link, useLocation } from 'react-router-dom'
import { useEffect, useRef } from 'react'
import { useStore } from '../store'

interface NavbarProps {
  onToggleSidebar?: () => void
}

export function Navbar({ onToggleSidebar }: NavbarProps) {
  const { theme, toggleTheme } = useStore()
  const location = useLocation()
  const navbarRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      if (navbarRef.current) {
        navbarRef.current.classList.toggle('navbar--scrolled', window.scrollY > 8)
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const isActive = (path: string) => location.pathname === path ? 'navbar__link navbar__link--active' : 'navbar__link'

  return (
    <nav className="navbar" id="main-nav" ref={navbarRef} role="navigation" aria-label="Navegación principal">
      <div className="navbar__inner">
        <Link to="/" className="navbar__logo" aria-label="LinguaFlow — Inicio">
          <span className="navbar__logo-mark" aria-hidden="true">語</span>
          <span className="navbar__logo-text">LinguaFlow</span>
        </Link>

        <ul className="navbar__links" role="list">
          <li><Link to="/" className={isActive('/')}>Inicio</Link></li>
        </ul>

        <div className="navbar__actions">
          <button className="icon-btn" id="theme-toggle" aria-label="Cambiar tema" onClick={toggleTheme}>
            {theme === 'light' ? <span>🌙</span> : <span>☀️</span>}
          </button>
          <button className="icon-btn navbar__hamburger" id="sidebar-toggle"
            aria-label="Abrir menú" aria-expanded="false" onClick={onToggleSidebar}>
            <span>☰</span>
          </button>
        </div>
      </div>
    </nav>
  )
}
