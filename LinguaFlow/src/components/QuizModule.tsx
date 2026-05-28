import { useState, useMemo, useCallback } from 'react'
import type { PhraseData, Token } from '../types'

interface QuizModuleProps {
  data: PhraseData
}

interface Question {
  tokenIndex: number
  char: string
  correctMeaning: string
  options: string[]
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export function QuizModule({ data }: QuizModuleProps) {
  const questions = useMemo<Question[]>(() => {
    return data.tokens.map((token, i) => {
      const correct = token.readings[token.defaultReadingIndex]?.meaning || ''
      const others = data.tokens
        .filter((_, j) => j !== i)
        .map(t => t.readings[t.defaultReadingIndex]?.meaning || '')
        .filter(Boolean)
      const opts = shuffle([correct, ...shuffle(others).slice(0, 3)])
      return { tokenIndex: i, char: token.char, correctMeaning: correct, options: opts }
    })
  }, [data])

  const [current, setCurrent] = useState(0)
  const [selected, setSelected] = useState<string | null>(null)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)

  const question = questions[current]

  const handleSelect = useCallback((opt: string) => {
    if (selected) return
    setSelected(opt)
    if (opt === question.correctMeaning) setScore(s => s + 1)
  }, [selected, question])

  const next = () => {
    if (current < questions.length - 1) {
      setSelected(null)
      setCurrent(c => c + 1)
    } else {
      setFinished(true)
    }
  }

  if (finished) {
    return (
      <section className="quiz" aria-label="Resultados del quiz">
        <div className="empty-state">
          <div className="empty-state__icon" aria-hidden="true">
            <span className="empty-state__char">{score === questions.length ? '🎉' : '📊'}</span>
          </div>
          <h3 className="empty-state__title">Quiz completado</h3>
          <p className="empty-state__desc">
            Acertaste <strong>{score}</strong> de <strong>{questions.length}</strong> preguntas
            ({Math.round(score / questions.length * 100)}%)
          </p>
          <button className="btn btn--primary" onClick={() => { setCurrent(0); setSelected(null); setScore(0); setFinished(false) }}>
            Intentar de nuevo
          </button>
        </div>
      </section>
    )
  }

  return (
    <section className="quiz" aria-label="Módulo de quiz">
      <div className="quiz__progress">
        <div className="progress-bar" aria-label="Progreso">
          <div className="progress-bar__fill" style={{ '--pct': `${((current + 1) / questions.length) * 100}%` } as React.CSSProperties}
            role="progressbar" aria-valuenow={Math.round((current + 1) / questions.length * 100)}
            aria-valuemin={0} aria-valuemax={100} />
        </div>
        <span className="quiz__step">{current + 1} / {questions.length}</span>
      </div>

      <div className="quiz__question-wrap">
        <p className="quiz__category">Significado</p>
        <h2 className="quiz__question">
          ¿Qué significa <span lang={data.sourceLang} className="quiz__target">{question.char}</span>?
        </h2>
      </div>

      <ul className="quiz__options" role="list">
        {question.options.map((opt, i) => {
          let cls = 'quiz__option'
          if (selected) {
            if (opt === question.correctMeaning) cls += ' quiz__option--correct'
            else if (opt === selected) cls += ' quiz__option--wrong'
          }
          return (
            <li key={i}>
              <button className={cls} onClick={() => handleSelect(opt)} disabled={!!selected}>
                {opt}
              </button>
            </li>
          )
        })}
      </ul>

      {selected && (
        <div className="quiz__feedback">
          <span className="quiz__feedback-icon">{selected === question.correctMeaning ? '✅' : '❌'}</span>
          <p className="quiz__feedback-text">
            {selected === question.correctMeaning
              ? `¡Correcto! ${question.char} significa "${question.correctMeaning}".`
              : `¡Incorrecto! ${question.char} significa "${question.correctMeaning}".`}
          </p>
          <button className="btn btn--primary btn--sm quiz__next-btn" onClick={next}>
            {current < questions.length - 1 ? 'Siguiente →' : 'Ver resultados'}
          </button>
        </div>
      )}
    </section>
  )
}
