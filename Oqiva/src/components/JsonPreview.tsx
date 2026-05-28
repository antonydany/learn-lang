import { useRef } from 'react'
import type { PhraseData } from '../types'
import { showToast } from './Toast'

interface JsonPreviewProps {
  data: PhraseData
  fileName: string
}

export function JsonPreview({ data, fileName }: JsonPreviewProps) {
  const detailsRef = useRef<HTMLDetailsElement>(null)
  const formatted = JSON.stringify(data, null, 2)
  const highlighted = formatted
    .replace(/("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?)/g, match =>
      match.endsWith(':')
        ? `<span style="color:#C1381A">${match}</span>`
        : `<span style="color:#C9963B">${match}</span>`)
    .replace(/\b(true|false)\b/g, '<span style="color:#7FB8CA">$1</span>')
    .replace(/\b(\d+)\b/g, '<span style="color:#9EA7CC">$1</span>')

  const copyJson = () => {
    navigator.clipboard.writeText(formatted)
    showToast('JSON copiado al portapapeles', 'success')
  }

  return (
    <details className="json-preview" ref={detailsRef}>
      <summary className="json-preview__header">
        <span>📄 JSON cargado</span>
        <code className="json-preview__filename">{fileName}</code>
        <span className="json-preview__chevron" aria-hidden="true">▾</span>
      </summary>
      <div className="json-preview__body">
        <div className="json-preview__toolbar">
          <button className="btn btn--ghost btn--xs" onClick={copyJson}>Copiar</button>
        </div>
        <pre className="json-preview__code"><code dangerouslySetInnerHTML={{ __html: highlighted }} /></pre>
      </div>
    </details>
  )
}
