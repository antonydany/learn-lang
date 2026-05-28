import { useState, useCallback } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useStore } from '../store'
import { UploadZone } from '../components/UploadZone'
import { showToast } from '../components/Toast'
import type { PhraseData } from '../types'

export function LanguagePage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { languages, addLesson, deleteLesson, getLanguageLessons } = useStore()
  const [showUpload, setShowUpload] = useState(false)
  const [rawJson, setRawJson] = useState('')
  const [jsonError, setJsonError] = useState('')

  const language = languages.find(l => l.id === id)
  const lessons = id ? getLanguageLessons(id) : []

  const handleUpload = useCallback((data: PhraseData, fileName: string) => {
    if (!id) return
    const lessonName = data.id || fileName.replace('.json', '')
    addLesson(id, lessonName, fileName, data)
    setShowUpload(false)
    setRawJson('')
    setJsonError('')
    showToast(`Lección "${lessonName}" creada`, 'success')
  }, [id, addLesson])

  const handleGenerateFromPaste = useCallback(() => {
    setJsonError('')
    if (!rawJson.trim()) {
      setJsonError('Pega el JSON antes de generar')
      return
    }
    try {
      const data = JSON.parse(rawJson) as PhraseData
      if (!data.tokens || !data.words || !data.original) {
        setJsonError('El JSON no tiene el formato esperado (faltan tokens, words u original)')
        return
      }
      handleUpload(data, 'pegado.json')
    } catch {
      setJsonError('El texto no es un JSON válido')
    }
  }, [rawJson, handleUpload])

  if (!language) {
    return (
      <div className="empty-state">
        <div className="empty-state__icon" aria-hidden="true">
          <span className="empty-state__char">?</span>
        </div>
        <h3 className="empty-state__title">Idioma no encontrado</h3>
        <p className="empty-state__desc">El idioma que buscas no existe o ha sido eliminado.</p>
        <Link to="/" className="btn btn--primary">Volver al inicio</Link>
      </div>
    )
  }

  return (
    <div>
      <nav className="breadcrumb" aria-label="Ruta de navegación">
        <ol>
          <li><Link to="/" className="breadcrumb__link">Inicio</Link></li>
          <li aria-hidden="true" className="breadcrumb__sep">/</li>
          <li aria-current="page" className="breadcrumb__current">{language.name}</li>
        </ol>
      </nav>

      <div className="page-header">
        <div>
          <h1 className="page-header__title">{language.name}</h1>
          <p className="page-header__sub">
            <span className="badge badge--lang">{language.code.toUpperCase()}</span>
            {' '}{language.nativeName} · {lessons.length} {lessons.length === 1 ? 'lección' : 'lecciones'}
          </p>
        </div>
        <button className="btn btn--primary" onClick={() => setShowUpload(!showUpload)}>
          {showUpload ? 'Cancelar' : '+ Subir JSON'}
        </button>
      </div>

      {showUpload && (
        <div className="upload-section">
          <UploadZone onUpload={handleUpload} />

          <div className="paste-divider">
            <span className="paste-divider__line"></span>
            <span className="paste-divider__text">o pega el JSON aquí</span>
            <span className="paste-divider__line"></span>
          </div>

          <div className="paste-zone">
            <textarea
              className="paste-zone__textarea"
              placeholder={'{\n  "id": "leccion-1",\n  "original": "你好世界",\n  "translation": "Hola mundo",\n  "tokens": [...],\n  "words": [...]\n}'}
              value={rawJson}
              onChange={e => { setRawJson(e.target.value); setJsonError('') }}
              spellCheck={false}
            />
            {jsonError && <p className="paste-zone__error">{jsonError}</p>}
            <button
              className="btn btn--primary paste-zone__btn"
              onClick={handleGenerateFromPaste}
              disabled={!rawJson.trim()}>
              Generar
            </button>
          </div>
        </div>
      )}

      {lessons.length === 0 && !showUpload ? (
        <div className="empty-state">
          <div className="empty-state__icon" aria-hidden="true">
            <span className="empty-state__char">语</span>
          </div>
          <h3 className="empty-state__title">Aún no hay lecciones</h3>
          <p className="empty-state__desc">
            Sube tu primer archivo JSON para empezar a aprender {language.name.toLowerCase()}.
          </p>
          <button className="btn btn--primary" onClick={() => setShowUpload(true)}>
            Subir JSON
          </button>
        </div>
      ) : (
        <div className="lesson-list">
          {lessons.map(lesson => (
            <div key={lesson.id} className="lesson-item"
              onClick={() => navigate(`/language/${id}/lesson/${lesson.id}`)}>
              <div className="lesson-item__info">
                <span className="lesson-item__name">{lesson.name}</span>
                <span className="lesson-item__meta">
                  {lesson.fileName} · {lesson.phraseData.tokens.length} tokens · {new Date(lesson.createdAt).toLocaleDateString()}
                </span>
              </div>
              <button className="icon-btn lesson-item__delete" aria-label={`Eliminar ${lesson.name}`}
                onClick={e => { e.stopPropagation(); deleteLesson(lesson.id); showToast(`"${lesson.name}" eliminada`, 'info') }}>
                ✕
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
