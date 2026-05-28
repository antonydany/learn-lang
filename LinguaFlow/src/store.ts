import { useState, useCallback, useEffect } from 'react'
import type { Language, Lesson } from './types'

interface AppState {
  languages: Language[]
  lessons: Lesson[]
  theme: 'light' | 'dark'
}

const STORAGE_KEY = 'linguaflow-state'

function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw) as AppState
  } catch {}
  return { languages: [], lessons: [], theme: 'light' }
}

function saveState(state: AppState) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}

let globalState = loadState()
const listeners = new Set<() => void>()

function emit() {
  listeners.forEach(fn => fn())
}

function updateState(fn: (draft: AppState) => AppState) {
  globalState = fn(globalState)
  saveState(globalState)
  emit()
}

function genId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7)
}

export function useStore() {
  const [, forceUpdate] = useState(0)

  useEffect(() => {
    const handler = () => forceUpdate(n => n + 1)
    listeners.add(handler)
    return () => { listeners.delete(handler) }
  }, [])

  const addLanguage = useCallback((name: string, code: string, nativeName: string) => {
    updateState(s => ({
      ...s,
      languages: [...s.languages, { id: genId(), name, code, nativeName, createdAt: Date.now() }],
    }))
  }, [])

  const deleteLanguage = useCallback((id: string) => {
    updateState(s => ({
      ...s,
      languages: s.languages.filter(l => l.id !== id),
      lessons: s.lessons.filter(l => l.languageId !== id),
    }))
  }, [])

  const addLesson = useCallback((languageId: string, name: string, fileName: string, phraseData: any) => {
    updateState(s => ({
      ...s,
      lessons: [...s.lessons, {
        id: genId(),
        languageId,
        name,
        fileName,
        phraseData,
        createdAt: Date.now(),
      }],
    }))
  }, [])

  const deleteLesson = useCallback((id: string) => {
    updateState(s => ({
      ...s,
      lessons: s.lessons.filter(l => l.id !== id),
    }))
  }, [])

  const toggleTheme = useCallback(() => {
    updateState(s => ({ ...s, theme: s.theme === 'light' ? 'dark' : 'light' }))
  }, [])

  const getLanguageLessons = useCallback((langId: string): Lesson[] => {
    return globalState.lessons.filter(l => l.languageId === langId)
  }, [])

  const getLesson = useCallback((lessonId: string): Lesson | undefined => {
    return globalState.lessons.find(l => l.id === lessonId)
  }, [])

  return {
    ...globalState,
    addLanguage,
    deleteLanguage,
    addLesson,
    deleteLesson,
    toggleTheme,
    getLanguageLessons,
    getLesson,
  }
}
