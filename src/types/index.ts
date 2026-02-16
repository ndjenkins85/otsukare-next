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
