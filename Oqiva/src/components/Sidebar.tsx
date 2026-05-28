import { Link, useLocation } from 'react-router-dom'
import { useStore } from '../store'

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const { languages, lessons } = useStore()
  const location = useLocation()

  const langLessonCount = (langId: string) => lessons.filter(l => l.languageId === langId).length

  return (
    <aside className={`sidebar${isOpen ? ' open' : ''}`} id="main-sidebar"
      role="complementary" aria-label="Panel lateral">
      <div className="sidebar__header">
        <span className="sidebar__label">Idiomas</span>
        <button className="icon-btn sidebar__close" id="sidebar-close"
          aria-label="Cerrar panel" onClick={onClose}>✕</button>
      </div>

      <div className="sidebar__section" style={{ marginBottom: '1rem' }}>
        <Link to="/" className="btn btn--primary btn--full" onClick={onClose}>
          + Nuevo Idioma
        </Link>
      </div>

      <hr className="divider" />

      <nav className="sidebar__nav" aria-label="Idiomas">
        <p className="sidebar__nav-label">Tus idiomas</p>
        <div className="sidebar__lang-list">
          {languages.length === 0 && (
            <p style={{ fontSize: '0.8rem', color: 'var(--stone-gray)', padding: '0.5rem' }}>
              Aún no hay idiomas
            </p>
          )}
          {languages.map(lang => (
            <Link key={lang.id} to={`/language/${lang.id}`}
              className={`sidebar__lang-item${location.pathname.includes(lang.id) ? ' sidebar__lang-item--active' : ''}`}
              onClick={onClose}>
              <span>{lang.nativeName}</span>
              <span className="sidebar__lang-code">{lang.code}</span>
              <span style={{ marginLeft: 'auto', fontSize: '0.7rem', color: 'var(--mist)' }}>
                {langLessonCount(lang.id)}
              </span>
            </Link>
          ))}
        </div>
      </nav>

      <div className="sidebar__footer">
        <Link to="/" className="sidebar__nav-item" onClick={onClose}>
          <span>Inicio</span>
        </Link>
      </div>
    </aside>
  )
}
