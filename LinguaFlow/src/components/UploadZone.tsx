import { useState, useCallback, useRef } from 'react'
import { showToast } from './Toast'
import type { PhraseData } from '../types'

interface UploadZoneProps {
  onUpload: (data: PhraseData, fileName: string) => void
}

export function UploadZone({ onUpload }: UploadZoneProps) {
  const [isDrag, setIsDrag] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const handleFile = useCallback((file: File) => {
    if (!file.name.endsWith('.json')) {
      showToast('Solo se aceptan archivos .json', 'error')
      return
    }
    if (file.size > 1024 * 1024) {
      showToast('El archivo no debe superar 1 MB', 'error')
      return
    }
    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const result = e.target?.result
        if (typeof result !== 'string') {
          showToast('Error al leer el archivo', 'error')
          return
        }
        const data = JSON.parse(result) as PhraseData
        if (!data.tokens || !data.words || !data.original) {
          showToast('El JSON no tiene el formato esperado', 'error')
          return
        }
        onUpload(data, file.name)
        showToast(`"${file.name}" cargado correctamente`, 'success')
      } catch {
        showToast('El archivo no es un JSON válido', 'error')
      }
    }
    reader.readAsText(file)
  }, [onUpload])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDrag(false)
    const file = e.dataTransfer.files[0]
    if (file) handleFile(file)
  }, [handleFile])

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) handleFile(file)
  }, [handleFile])

  return (
    <div className="upload-zone"
      data-state={isDrag ? 'drag' : 'idle'}
      role="button" tabIndex={0}
      aria-label="Subir archivo JSON. Haz clic o arrastra el archivo aquí."
      onClick={() => inputRef.current?.click()}
      onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') inputRef.current?.click() }}
      onDragOver={e => { e.preventDefault(); setIsDrag(true) }}
      onDragLeave={() => setIsDrag(false)}
      onDrop={handleDrop}>

      <div className="upload-zone__idle">
        <div className="upload-zone__icon-wrap" aria-hidden="true">
          <svg className="upload-zone__icon" viewBox="0 0 48 48" fill="none">
            <rect width="48" height="48" rx="12" fill="var(--glow-vermilion)" />
            <path d="M24 32V16M24 16l-6 6M24 16l6 6" stroke="var(--vermilion)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M14 36h20" stroke="var(--mist)" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>
        <p className="upload-zone__title">Arrastra tu JSON aquí</p>
        <p className="upload-zone__sub">o <span className="upload-zone__link">haz clic para explorar</span></p>
        <p className="upload-zone__hint">Solo archivos <code>.json</code> — máx. 1 MB</p>
      </div>

      <div className="upload-zone__drag-overlay" aria-hidden="true">
        <span className="upload-zone__drag-text">¡Suéltalo!</span>
      </div>

      <input ref={inputRef} type="file" accept=".json" className="visually-hidden" aria-label="Seleccionar archivo JSON" onChange={handleChange} />
    </div>
  )
}
