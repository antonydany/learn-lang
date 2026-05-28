import { useState } from 'react'
import type { PhraseData } from '../types'
import { TokenCard } from './TokenCard'

interface TokenGridProps {
  data: PhraseData
  onTokenExpand: (index: number) => void
}

export function TokenGrid({ data, onTokenExpand }: TokenGridProps) {
  const [isGrid, setIsGrid] = useState(true)

  return (
    <section className="token-grid" aria-label="Caracteres de la frase">
      <div className="token-grid__header">
        <h2 className="token-grid__title">
          Caracteres
          <span className="badge badge--muted">{data.tokens.length}</span>
        </h2>
        <div className="token-grid__controls">
          <button className={`btn btn--ghost btn--xs${isGrid ? ' btn--primary' : ''}`}
            onClick={() => setIsGrid(true)} aria-label="Vista cuadrícula" aria-pressed={isGrid}>
            ⊞
          </button>
          <button className={`btn btn--ghost btn--xs${!isGrid ? ' btn--primary' : ''}`}
            onClick={() => setIsGrid(false)} aria-label="Vista lista" aria-pressed={!isGrid}>
            ≡
          </button>
        </div>
      </div>

      <div className={`token-grid__items${!isGrid ? ' token-grid__items--list' : ''}`}
        id="token-grid-items" role="list" aria-label="Lista de tokens">
        {data.tokens.map((token, i) => (
          <TokenCard key={i} token={token} index={i} onExpand={() => onTokenExpand(i)} />
        ))}
      </div>
    </section>
  )
}
