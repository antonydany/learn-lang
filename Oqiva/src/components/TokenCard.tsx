import { useState } from 'react'
import type { Token } from '../types'

interface TokenCardProps {
  token: Token
  index: number
  onExpand: () => void
}

export function TokenCard({ token, index, onExpand }: TokenCardProps) {
  const [variantIdx, setVariantIdx] = useState(0)
  const [switching, setSwitching] = useState(false)

  const reading = token.readings[token.defaultReadingIndex]
  const variants = token.variants

  const switchVariant = (idx: number) => {
    if (idx === variantIdx) return
    setSwitching(true)
    setTimeout(() => {
      setVariantIdx(idx)
      setSwitching(false)
    }, 150)
  }

  return (
    <article className="token-card" data-index={index} aria-label={`Token: ${token.char}`}>
      <div className="token-card__header">
        <span className="token-card__index">#{index + 1}</span>
        {variants.length > 1 && (
          <div className="token-card__variant-wrap">
            <div className="variant-switcher" role="group" aria-label="Variante del carácter">
              {variants.map((v, i) => (
                <button
                  key={v.type}
                  className={`variant-btn${i === variantIdx ? ' variant-btn--active' : ''}`}
                  data-type={v.type}
                  aria-pressed={i === variantIdx}
                  onClick={() => switchVariant(i)}
                >
                  {v.type === 'simplified' ? '简' : v.type === 'traditional' ? '繁' : v.type.slice(0, 2)}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="token-card__char-wrap" onClick={onExpand}>
        <span className={`token-card__char${switching ? ' switching' : ''}`} lang="zh">
          {variants[variantIdx].value}
        </span>
      </div>

      {reading && (
        <div className="token-card__reading">
          <span className="reading-badge">
            <span className="reading-badge__pinyin">{reading.pinyin || reading.phonetic}</span>
            {reading.meaning && (
              <>
                <span className="reading-badge__dot" aria-hidden="true">·</span>
                <span className="reading-badge__meaning">{reading.meaning}</span>
              </>
            )}
          </span>
        </div>
      )}

      <p className="token-card__explanation">{token.explanation}</p>

      <div className="token-card__actions">
        <button className="token-card__expand-btn" onClick={onExpand}>
          Etimología completa →
        </button>
      </div>
    </article>
  )
}
