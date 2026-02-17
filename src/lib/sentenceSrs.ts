import { Sentence, SentenceProgress, SentenceKnown, VocabularyWord } from '@/types'
import sentenceData from '@/data/sentences.json'
import vocabularyData from '@/data/vocabulary.json'

const STORAGE_KEY = 'otsukare_srs_sentences'

/**
 * Get SRS progress for sentences from localStorage
 */
export function getSentenceProgress(): SentenceProgress {
  if (typeof window === 'undefined') return {}
  
  const stored = localStorage.getItem(STORAGE_KEY)
  return stored ? JSON.parse(stored) : {}
}

/**
 * Save sentence SRS progress to localStorage
 */
export function saveSentenceProgress(progress: SentenceProgress): void {
  if (typeof window === 'undefined') return
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
}

/**
 * Update a single sentence's progress after an exercise
 */
export function updateSentenceProgress(sentenceId: number, correct: boolean): void {
  const progress = getSentenceProgress()
  const key = sentenceId.toString()
  const existing = progress[key]

  if (correct) {
    progress[key] = {
      id: sentenceId,
      level: existing ? existing.level + 1 : 1,
      tokens: existing ? existing.tokens + 1 : 1,
      lastPracticed: Date.now(),
    }
  } else {
    progress[key] = {
      id: sentenceId,
      level: 0,
      tokens: existing ? Math.max(0, existing.tokens - 1) : 0,
      lastPracticed: Date.now(),
    }
  }

  saveSentenceProgress(progress)
}

/**
 * Fill placeholders in a sentence template with random words
 */
export function fillSentencePlaceholders(sentence: Sentence): {
  filledEnglish: string
  filledJapanese: string
  usedWords: { [placeholder: string]: VocabularyWord }
} {
  const allWords = vocabularyData.allWords as VocabularyWord[]
  const usedWords: { [placeholder: string]: VocabularyWord } = {}
  
  let filledEnglish = sentence.english
  let filledJapanese = sentence.japanese

  // For each unique placeholder, pick a random word with matching tag
  for (const placeholder of sentence.placeholders) {
    // Find words that have this tag
    const matchingWords = allWords.filter(w => w.tags.includes(placeholder))
    
    if (matchingWords.length > 0) {
      const randomWord = matchingWords[Math.floor(Math.random() * matchingWords.length)]
      usedWords[placeholder] = randomWord
      
      // Replace in English template
      const englishRegex = new RegExp(`\\[${placeholder}\\]`, 'g')
      filledEnglish = filledEnglish.replace(englishRegex, randomWord.english)
      
      // Replace in Japanese template
      const japaneseRegex = new RegExp(`\\[${placeholder}\\]`, 'g')
      filledJapanese = filledJapanese.replace(japaneseRegex, randomWord.kana)
    } else {
      // If no matching words found, leave placeholder as is
      console.warn(`No words found for placeholder: ${placeholder}`)
    }
  }

  return { filledEnglish, filledJapanese, usedWords }
}

/**
 * Get the next sentence to practice using SRS algorithm
 */
export function getNextSentence(): Sentence | null {
  const allSentences: Sentence[] = sentenceData.sentences as Sentence[]
  
  if (allSentences.length === 0) return null

  const progress = getSentenceProgress()
  const knownIds = Object.keys(progress).map(id => parseInt(id))

  // 15% chance to introduce a new sentence (or if less than 5 sentences known)
  if (Math.random() < 0.15 || knownIds.length < 5) {
    const unknownSentences = allSentences.filter(s => !knownIds.includes(s.id))
    if (unknownSentences.length > 0) {
      return unknownSentences[Math.floor(Math.random() * unknownSentences.length)]
    }
  }

  // If we have at least 5 known sentences, use weighted selection
  if (knownIds.length >= 5) {
    const levels = knownIds.map(id => progress[id.toString()].level)
    const maxLevel = Math.max(...levels)
    
    // Weight by (maxLevel - level + 1)^2
    const weights = knownIds.map(id => {
      const level = progress[id.toString()].level
      return Math.pow(maxLevel - level + 1, 2)
    })
    
    const totalWeight = weights.reduce((sum, w) => sum + w, 0)
    let random = Math.random() * totalWeight
    
    for (let i = 0; i < knownIds.length; i++) {
      random -= weights[i]
      if (random <= 0) {
        const selectedId = knownIds[i]
        return allSentences.find(s => s.id === selectedId) || null
      }
    }
  }

  // Fallback: random selection
  return allSentences[Math.floor(Math.random() * allSentences.length)]
}

/**
 * Get overall sentence progress
 */
export function getOverallSentenceProgress(): number {
  const progress = getSentenceProgress()
  const totalSentences = sentenceData.totalSentences
  const knownSentences = Object.values(progress).filter(s => s.level > 0).length

  return totalSentences > 0 ? Math.round((knownSentences / totalSentences) * 100) : 0
}

/**
 * Get detailed sentence statistics
 */
export function getSentenceStats() {
  const progress = getSentenceProgress()
  const totalSentences = sentenceData.totalSentences
  const knownSentences = Object.values(progress).filter(s => s.level > 0).length
  const totalTokens = Object.values(progress).reduce((sum, s) => sum + s.tokens, 0)
  const averageLevel = knownSentences > 0
    ? Object.values(progress).reduce((sum, s) => sum + s.level, 0) / knownSentences
    : 0

  return {
    totalSentences,
    knownSentences,
    totalTokens,
    averageLevel: Math.round(averageLevel * 10) / 10,
    progressPercent: Math.round((knownSentences / totalSentences) * 100),
  }
}

/**
 * Reset sentence progress
 */
export function resetSentenceProgress(): void {
  if (typeof window === 'undefined') return
  
  localStorage.removeItem(STORAGE_KEY)
}
