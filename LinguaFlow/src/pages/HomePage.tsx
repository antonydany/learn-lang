import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../store'
import { Hero } from '../components/Hero'
import { LanguageForm } from '../components/LanguageForm'
import { showToast } from '../components/Toast'

export function HomePage() {
  const { languages, lessons, addLanguage, deleteLanguage } = useStore()
  const navigate = useNavigate()
  const [showForm, setShowForm] = useState(false)

  if (languages.length === 0 && !showForm) {
    return <Hero onUpload={() => setShowForm(true)} />
  }

  const handleCreateLanguage = (name: string, code: string, nativeName: string) => {
    addLanguage(name, code, nativeName)
    setShowForm(false)
    showToast(`Idioma "${name}" creado`, 'success')
  }

  const lessonCount = (langId: string) => lessons.filter(l => l.languageId === langId).length

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-header__title">Tus idiomas</h1>
          <p className="page-header__sub">{languages.length} idiomas, {lessons.length} lecciones</p>
        </div>
        <button className="btn btn--primary" onClick={() => setShowForm(true)}>
          + Nuevo idioma
        </button>
      </div>

      {showForm && (
        <LanguageForm
          onSubmit={handleCreateLanguage}
          onCancel={() => setShowForm(false)}
        />
      )}

      <div className="lang-list">
        {languages.map(lang => (
          <div key={lang.id} className="lang-card" onClick={() => navigate(`/language/${lang.id}`)}>
            <button className="icon-btn lang-card__delete" aria-label={`Eliminar ${lang.name}`}
              onClick={e => { e.stopPropagation(); deleteLanguage(lang.id); showToast(`"${lang.name}" eliminado`, 'info') }}>
              ✕
            </button>
            <div className="lang-card__header">
              <span className="lang-card__name">{lang.name}</span>
              <span className="lang-card__code">{lang.code.toUpperCase()}</span>
            </div>
            <span className="lang-card__native">{lang.nativeName}</span>
            <span className="lang-card__count">
              {lessonCount(lang.id)} {lessonCount(lang.id) === 1 ? 'lección' : 'lecciones'}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
