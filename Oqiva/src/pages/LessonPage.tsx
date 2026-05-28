import { useState, useCallback } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useStore } from '../store'
import { PhraseBanner } from '../components/PhraseBanner'
import { TokenGrid } from '../components/TokenGrid'
import { WordChips } from '../components/WordChips'
import { ExplanationDrawer } from '../components/ExplanationDrawer'
import { JsonPreview } from '../components/JsonPreview'
import { FlashcardViewer } from '../components/FlashcardViewer'
import { QuizModule } from '../components/QuizModule'
import { Tabs } from '../components/Tabs'

export function LessonPage() {
  const { id, lessonId } = useParams<{ id: string; lessonId: string }>()
  const { getLesson, languages } = useStore()
  const [drawerToken, setDrawerToken] = useState<{ index: number } | null>(null)

  const lesson = lessonId ? getLesson(lessonId) : undefined
  const language = languages.find(l => l.id === id)

  const handleTokenClick = useCallback((index: number) => {
    setDrawerToken({ index })
  }, [])

  const closeDrawer = useCallback(() => {
    setDrawerToken(null)
  }, [])

  if (!lesson) {
    return (
      <div className="empty-state">
        <div className="empty-state__icon" aria-hidden="true">
          <span className="empty-state__char">?</span>
        </div>
        <h3 className="empty-state__title">Lección no encontrada</h3>
        <p className="empty-state__desc">La lección que buscas no existe o ha sido eliminada.</p>
        <Link to="/" className="btn btn--primary">Volver al inicio</Link>
      </div>
    )
  }

  const data = lesson.phraseData
  const selectedToken = drawerToken !== null ? data.tokens[drawerToken.index] : null

  const tabs = [
    {
      id: 'tokens',
      label: 'Caracteres',
      content: (
        <>
          <TokenGrid data={data} onTokenExpand={handleTokenClick} />
          <WordChips data={data} />
        </>
      ),
    },
    {
      id: 'words',
      label: 'Palabras',
      content: <WordChips data={data} />,
    },
    {
      id: 'flashcard',
      label: 'Flashcards',
      content: <FlashcardViewer data={data} />,
    },
    {
      id: 'quiz',
      label: 'Quiz',
      content: <QuizModule data={data} />,
    },
  ]

  return (
    <div>
      <nav className="breadcrumb" aria-label="Ruta de navegación">
        <ol>
          <li><Link to="/" className="breadcrumb__link">Inicio</Link></li>
          <li aria-hidden="true" className="breadcrumb__sep">/</li>
          <li><Link to={`/language/${id}`} className="breadcrumb__link">{language?.name || 'Idioma'}</Link></li>
          <li aria-hidden="true" className="breadcrumb__sep">/</li>
          <li aria-current="page" className="breadcrumb__current">{lesson.name}</li>
        </ol>
      </nav>

      <PhraseBanner data={data} onTokenClick={handleTokenClick} />
      <JsonPreview data={data} fileName={lesson.fileName} />

      <Tabs tabs={tabs} />

      <ExplanationDrawer
        token={selectedToken}
        index={drawerToken?.index ?? null}
        onClose={closeDrawer}
      />
    </div>
  )
}
