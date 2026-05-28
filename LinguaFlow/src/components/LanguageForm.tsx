import { useState } from 'react'

interface LanguageFormProps {
  onSubmit: (name: string, code: string, nativeName: string) => void
  onCancel: () => void
}

const LANG_OPTIONS = [
  { code: 'zh', name: 'Chino' },
  { code: 'en', name: 'Inglés' },
  { code: 'es', name: 'Español' },
  { code: 'ja', name: 'Japonés' },
  { code: 'ko', name: 'Coreano' },
  { code: 'fr', name: 'Francés' },
  { code: 'de', name: 'Alemán' },
  { code: 'it', name: 'Italiano' },
  { code: 'pt', name: 'Portugués' },
  { code: 'ar', name: 'Árabe' },
  { code: 'ru', name: 'Ruso' },
  { code: 'hi', name: 'Hindi' },
]

const NATIVE_MAP: Record<string, string> = {
  zh: '中文', en: 'English', es: 'Español', ja: '日本語', ko: '한국어',
  fr: 'Français', de: 'Deutsch', it: 'Italiano', pt: 'Português',
  ar: 'العربية', ru: 'Русский', hi: 'हिन्दी',
}

export function LanguageForm({ onSubmit, onCancel }: LanguageFormProps) {
  const [code, setCode] = useState('')
  const [customName, setCustomName] = useState('')
  const [customNative, setCustomNative] = useState('')

  const selectedLang = LANG_OPTIONS.find(l => l.code === code)
  const displayName = selectedLang?.name || (customName || '')
  const displayNative = selectedLang ? (NATIVE_MAP[code] || code) : (customNative || '')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!displayName || !displayNative) return
    onSubmit(displayName, code || 'custom', displayNative)
  }

  return (
    <form className="lang-form" onSubmit={handleSubmit}>
      <h2 className="lang-form__title">Nuevo idioma</h2>

      <div className="field">
        <label className="field__label" htmlFor="lang-code">Idioma</label>
        <div className="select-wrap" style={{ position: 'relative' }}>
          <select id="lang-code" className="select" value={code}
            onChange={e => setCode(e.target.value)}
            style={{ appearance: 'none', width: '100%', padding: '0.65rem 2.5rem 0.65rem 0.9rem', border: '1.5px solid var(--mist)', borderRadius: '10px', background: 'var(--surface-raised)', fontSize: '0.9rem', fontFamily: 'var(--font-body)', color: 'var(--ink-black)', cursor: 'pointer', outline: 'none' }}>
            <option value="">Selecciona un idioma...</option>
            {LANG_OPTIONS.map(l => (
              <option key={l.code} value={l.code}>{l.name} ({l.code.toUpperCase()})</option>
            ))}
            <option value="__custom__">Otro (personalizado)</option>
          </select>
        </div>
      </div>

      <div className="field">
        <label className="field__label" htmlFor="lang-name">Nombre del idioma</label>
        <input id="lang-name" className="input" value={displayName} readOnly={!!selectedLang}
          onChange={e => setCustomName(e.target.value)}
          placeholder={selectedLang ? selectedLang.name : 'Ej: Swahili'} />
      </div>

      <div className="field">
        <label className="field__label" htmlFor="lang-native">Nombre nativo</label>
        <input id="lang-native" className="input" value={displayNative} readOnly={!!selectedLang}
          onChange={e => setCustomNative(e.target.value)}
          placeholder={selectedLang ? displayNative : 'Ej: Kiswahili'} />
      </div>

      <div className="lang-form__actions">
        <button type="button" className="btn btn--ghost" onClick={onCancel}>Cancelar</button>
        <button type="submit" className="btn btn--primary" disabled={!displayName || !displayNative}>
          Crear idioma
        </button>
      </div>
    </form>
  )
}
