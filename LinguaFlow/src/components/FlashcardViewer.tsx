import { useState } from 'react'
import type { PhraseData, Token } from '../types'

interface FlashcardViewerProps {
  data: PhraseData
}

export function FlashcardViewer({ data }: FlashcardViewerProps) {
  const [current, setCurrent] = useState(0)
  const [flipped, setFlipped] = useState(false)

  const token = data.tokens[current]
  if (!token) return <p style={{ textAlign: 'center', color: 'var(--stone-gray)', padding: '2rem' }}>No hay tokens para mostrar</p>

  const reading = token.readings[token.defaultReadingIndex]

  const next = () => {
    if (current < data.tokens.length - 1) {
      setFlipped(false)
      setCurrent(c => c + 1)
    }
  }

  const prev = () => {
    if (current > 0) {
      setFlipped(false)
      setCurrent(c => c - 1)
    }
  }

  const handleFlip = () => setFlipped(f => !f)

  return (
    <section className="flashcard-viewer" aria-label="Modo flashcard">
      <div className="flashcard" id="flashcard"
        role="button" tabIndex={0}
        aria-label="Tarjeta flashcard. Presiona Enter o clic para voltear."
        data-flipped={flipped}
        onClick={handleFlip}
        onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handleFlip() } }}>
        <div className="flashcard__inner">
          <div className="flashcard__face flashcard__face--front">
            <span className="flashcard__char" lang={data.sourceLang}>{token.char}</span>
            <p className="flashcard__prompt">¿Qué significa este carácter?</p>
          </div>
          <div className="flashcard__face flashcard__face--back">
            <div className="flashcard__reading-wrap">
              <span className="reading-badge">
                <span className="reading-badge__pinyin">{reading?.pinyin || reading?.phonetic || ''}</span>
              </span>
            </div>
            <span className="flashcard__char flashcard__char--sm" lang={data.sourceLang}>{token.char}</span>
            <p className="flashcard__answer">{reading?.meaning || ''}</p>
            <p className="flashcard__explanation">{token.explanation}</p>
          </div>
        </div>
      </div>

      <div className="flashcard-viewer__nav">
        <button className="btn btn--ghost" onClick={prev} disabled={current === 0} aria-label="Tarjeta anterior">
          ← Anterior
        </button>
        <span className="flashcard-viewer__counter" aria-live="polite">
          <strong>{current + 1}</strong> / {data.tokens.length}
        </span>
        <button className="btn btn--primary" onClick={next} disabled={current === data.tokens.length - 1} aria-label="Siguiente tarjeta">
          Siguiente →
        </button>
      </div>

      {flipped && (
        <div className="flashcard-viewer__rating" id="fc-rating">
          <p className="flashcard-viewer__rating-label">¿Qué tan bien lo sabías?</p>
          <div className="flashcard-viewer__rating-btns">
            <button className="btn btn--ghost btn--sm rating-btn" onClick={next}>😕 Difícil</button>
            <button className="btn btn--ghost btn--sm rating-btn" onClick={next}>🤔 Regular</button>
            <button className="btn btn--ghost btn--sm rating-btn" onClick={next}>✅ Fácil</button>
          </div>
        </div>
      )}
    </section>
  )
}
