export interface KanaCharacter {
  kana: string
  romanji: string
  tags: string
}

export interface KanaData {
  hiragana: KanaCharacter[]
  katakana: KanaCharacter[]
}

export interface KanaKnown {
  kana: string
  level: number
  tokens: number
  lastPracticed: number
}

export interface SRSProgress {
  [kana: string]: KanaKnown
}

export type KanaType = 'hiragana' | 'katakana'

export type ExerciseType = 'multiple-choice' | 'written-response'

export interface Exercise {
  type: ExerciseType
  question: string
  answer: string
  choices?: string[]
}

export interface ExerciseResult {
  correct: boolean
  answer: string
  userAnswer: string
}

// Vocabulary types
export interface VocabularyWord {
  id: number
  english: string
  kana: string
  kanji: string | null
  romanji: string
  tags: string[]
  module: string
  lesson: number
}

export interface VocabularyModule {
  name: string
  lessons: {
    [lesson: number]: VocabularyWord[]
  }
  totalWords: number
}

export interface VocabularyData {
  modules: {
    [moduleName: string]: VocabularyModule
  }
  allWords: VocabularyWord[]
  totalWords: number
}

export interface VocabKnown {
  id: number
  level: number
  tokens: number
  lastPracticed: number
}

export interface VocabProgress {
  [wordId: string]: VocabKnown
}

// Sentence types
export interface Sentence {
  id: number
  english: string
  japanese: string
  tags: string[]
  placeholders: string[]
}

export interface SentenceData {
  sentences: Sentence[]
  totalSentences: number
}

export interface SentenceKnown {
  id: number
  level: number
  tokens: number
  lastPracticed: number
}

export interface SentenceProgress {
  [sentenceId: string]: SentenceKnown
}
