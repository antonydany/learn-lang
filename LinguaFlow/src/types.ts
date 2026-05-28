export interface Variant {
  type: string
  value: string
}

export interface Reading {
  phonetic?: string
  pinyin?: string
  meaning: string
}

export interface Token {
  char: string
  variants: Variant[]
  readings: Reading[]
  defaultReadingIndex: number
  explanation: string
}

export interface Word {
  indices: number[]
  word: string
  translation: string
}

export interface PhraseData {
  id: string
  sourceLang: string
  targetLang: string
  original: string
  translation: string
  tokens: Token[]
  words: Word[]
}

export interface Language {
  id: string
  name: string
  code: string
  nativeName: string
  createdAt: number
}

export interface Lesson {
  id: string
  languageId: string
  name: string
  fileName: string
  phraseData: PhraseData
  createdAt: number
}
