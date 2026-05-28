import { useEffect, useState, useCallback } from 'react'

interface ToastItem {
  id: number
  message: string
  type: 'success' | 'error' | 'info'
  exiting?: boolean
}

let toastId = 0
const listeners: Array<(toast: ToastItem) => void> = []

export function showToast(message: string, type: 'success' | 'error' | 'info' = 'info', duration = 4000) {
  const id = ++toastId
  const toast: ToastItem = { id, message, type }
  listeners.forEach(fn => fn(toast))
  setTimeout(() => dismissToast(id), duration)
}

function dismissToast(id: number) {
  dismissListeners.forEach(fn => fn(id))
}

const dismissListeners: Array<(id: number) => void> = []

export function ToastContainer() {
  const [toasts, setToasts] = useState<ToastItem[]>([])

  const addToast = useCallback((toast: ToastItem) => {
    setToasts(prev => [...prev, toast])
  }, [])

  const removeToast = useCallback((id: number) => {
    setToasts(prev => prev.map(t => t.id === id ? { ...t, exiting: true } : t))
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id))
    }, 300)
  }, [])

  useEffect(() => {
    listeners.push(addToast)
    dismissListeners.push(removeToast)
    return () => {
      listeners.splice(listeners.indexOf(addToast), 1)
      dismissListeners.splice(dismissListeners.indexOf(removeToast), 1)
    }
  }, [addToast, removeToast])

  return (
    <div className="toast-region" role="alert" aria-live="polite" aria-atomic="false">
      {toasts.map(t => (
        <div key={t.id} className={`toast toast--${t.type}${t.exiting ? ' exiting' : ''}`} role="status">
          <p className="toast__message">{t.message}</p>
          <button className="toast__close" aria-label="Cerrar notificación" onClick={() => removeToast(t.id)}>✕</button>
        </div>
      ))}
    </div>
  )
}
