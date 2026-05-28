import type { PhraseData } from '../types'

interface WordChipsProps {
  data: PhraseData
}

export function WordChips({ data }: WordChipsProps) {
  return (
    <section className="words-section" aria-label="Palabras identificadas">
      <h2 className="section-title">Palabras</h2>
      <div className="words-list">
        {data.words.map((w, i) => {
          const chars = w.indices.map(idx => data.tokens[idx].char).join('')
          const isMulti = w.indices.length > 1
          return (
            <div key={i} className={`word-group-chip${isMulti ? ' word-group-chip--multi' : ''}`}
              data-word={w.word}>
              <span className="word-group-chip__chars" lang={data.sourceLang}>{chars}</span>
              <span className="word-group-chip__sep" aria-hidden="true">=</span>
              <span className="word-group-chip__translation">{w.translation}</span>
              {isMulti && (
                <span className="badge badge--info word-group-chip__multi-badge">
                  {w.indices.length} char
                </span>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}
