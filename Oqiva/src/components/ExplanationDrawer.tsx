import { useEffect, useRef } from 'react'
import type { Token } from '../types'

interface ExplanationDrawerProps {
  token: Token | null
  index: number | null
  onClose: () => void
}

export function ExplanationDrawer({ token, index, onClose }: ExplanationDrawerProps) {
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    if (token) {
      document.addEventListener('keydown', handleKey)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [token, onClose])

  if (!token) return null

  const reading = token.readings[token.defaultReadingIndex]

  return (
    <div className="drawer" role="dialog" aria-modal="true" aria-labelledby="drawer-title">
      <div className="drawer__backdrop" onClick={onClose} />
      <div className="drawer__panel" ref={panelRef}>
        <div className="drawer__header">
          <div className="drawer__title-group">
            <span className="drawer__char" lang="zh">{token.char}</span>
            <div>
              <h2 className="drawer__title" id="drawer-title">Etimología</h2>
              <p className="drawer__subtitle">
                {reading?.pinyin || reading?.phonetic}{reading?.meaning ? ` · ${reading.meaning}` : ''}
              </p>
            </div>
          </div>
          <button className="icon-btn drawer__close" aria-label="Cerrar" onClick={onClose}>✕</button>
        </div>

        <div className="drawer__body">
          <section className="drawer__section">
            <h3 className="drawer__section-title">Origen</h3>
            <p className="drawer__text">{token.explanation}</p>
          </section>

          {token.variants.length > 1 && (
            <section className="drawer__section">
              <h3 className="drawer__section-title">Variantes</h3>
              <div className="drawer__variants">
                {token.variants.map((v, i) => (
                  <div key={i} className="drawer__variant-item">
                    <span className="drawer__variant-char">{v.value}</span>
                    <span className="drawer__variant-label">
                      {v.type === 'simplified' ? '简体 Simplificado' :
                       v.type === 'traditional' ? '繁體 Tradicional' : v.type}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          )}

          <section className="drawer__section">
            <h3 className="drawer__section-title">Lecturas</h3>
            {token.readings.map((r, i) => (
              <div key={i} className="drawer__reading-item">
                <span className="reading-badge">
                  <span className="reading-badge__pinyin">{r.pinyin || r.phonetic}</span>
                  <span className="reading-badge__dot" aria-hidden="true">·</span>
                  <span className="reading-badge__meaning">{r.meaning}</span>
                </span>
              </div>
            ))}
          </section>
        </div>

        <div className="drawer__footer">
          <button className="btn btn--primary btn--full" onClick={onClose}>
            Cerrar
          </button>
        </div>
      </div>
    </div>
  )
}
