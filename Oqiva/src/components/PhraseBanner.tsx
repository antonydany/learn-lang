import type { PhraseData } from '../types'

interface PhraseBannerProps {
  data: PhraseData
  onTokenClick: (index: number) => void
}

export function PhraseBanner({ data, onTokenClick }: PhraseBannerProps) {
  const groupedIndices = new Set<number>()
  const lastInGroup = new Set<number>()
  const firstInGroup = new Set<number>()

  data.words.forEach(w => {
    if (w.indices.length > 1) {
      w.indices.forEach(i => groupedIndices.add(i))
      lastInGroup.add(w.indices[w.indices.length - 1])
      firstInGroup.add(w.indices[0])
    }
  })

  return (
    <section className="phrase-banner" aria-label="Frase a estudiar">
      <div className="phrase-banner__meta">
        <span className="badge badge--lang">{data.sourceLang.toUpperCase()}</span>
        <span aria-hidden="true" style={{ color: 'var(--mist)' }}>→</span>
        <span className="badge badge--lang">{data.targetLang.toUpperCase()}</span>
        <span className="phrase-banner__id">{data.id}</span>
      </div>

      <div className="phrase-banner__original" lang={data.sourceLang} aria-label="Frase original">
        {data.tokens.map((token, i) => {
          let cls = 'phrase-token'
          if (groupedIndices.has(i)) cls += ' phrase-token--grouped'
          if (firstInGroup.has(i)) cls += ' phrase-token--grouped-first'
          if (lastInGroup.has(i)) cls += ' phrase-token--grouped-last'
          return (
            <span
              key={i}
              className={cls}
              data-index={i}
              tabIndex={0}
              lang={data.sourceLang}
              onClick={() => onTokenClick(i)}
              onKeyDown={e => { if (e.key === 'Enter') onTokenClick(i) }}
            >
              {token.char}
            </span>
          )
        })}
      </div>

      <p className="phrase-banner__translation">{data.translation}</p>
    </section>
  )
}
