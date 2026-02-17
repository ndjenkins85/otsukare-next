import { VocabularyWord, VocabProgress, VocabKnown } from '@/types'
import vocabularyData from '@/data/vocabulary.json'

const STORAGE_KEY = 'otsukare_srs_vocabulary'

/**
 * Get SRS progress for vocabulary from localStorage
 */
export function getVocabProgress(): VocabProgress {
  if (typeof window === 'undefined') return {}
  
  const stored = localStorage.getItem(STORAGE_KEY)
  return stored ? JSON.parse(stored) : {}
}

/**
 * Save vocabulary SRS progress to localStorage
 */
export function saveVocabProgress(progress: VocabProgress): void {
  if (typeof window === 'undefined') return
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
}

/**
 * Update a single word's progress after an exercise
 */
export function updateVocabProgress(wordId: number, correct: boolean): void {
  const progress = getVocabProgress()
  const key = wordId.toString()
  const existing = progress[key]

  if (correct) {
    progress[key] = {
      id: wordId,
      level: existing ? existing.level + 1 : 1,
      tokens: existing ? existing.tokens + 1 : 1,
      lastPracticed: Date.now(),
    }
  } else {
    progress[key] = {
      id: wordId,
      level: 0,
      tokens: existing ? Math.max(0, existing.tokens - 1) : 0,
      lastPracticed: Date.now(),
    }
  }

  saveVocabProgress(progress)
}

/**
 * Get the next word to practice using SRS algorithm
 */
export function getNextWord(moduleFilter?: string): VocabularyWord | null {
  const allWords: VocabularyWord[] = vocabularyData.allWords as VocabularyWord[]
  
  // Filter by module if specified
  const availableWords = moduleFilter 
    ? allWords.filter(w => w.module === moduleFilter)
    : allWords

  if (availableWords.length === 0) return null

  const progress = getVocabProgress()
  const knownIds = Object.keys(progress).map(id => parseInt(id))

  // 10% chance to introduce a completely new word (or if less than 16 words known)
  if (Math.random() < 0.1 || knownIds.length < 16) {
    const unknownWords = availableWords.filter(w => !knownIds.includes(w.id))
    if (unknownWords.length > 0) {
      return unknownWords[Math.floor(Math.random() * unknownWords.length)]
    }
  }

  // Filter known words to those in available set
  const availableKnownIds = knownIds.filter(id => 
    availableWords.some(w => w.id === id)
  )

  // If we have at least 16 known words, use weighted selection
  if (availableKnownIds.length >= 16) {
    const levels = availableKnownIds.map(id => progress[id.toString()].level)
    const maxLevel = Math.max(...levels)
    
    // Weight by (maxLevel - level + 1)^3 to heavily favor lower levels
    const weights = availableKnownIds.map(id => {
      const level = progress[id.toString()].level
      return Math.pow(maxLevel - level + 1, 3)
    })
    
    const totalWeight = weights.reduce((sum, w) => sum + w, 0)
    let random = Math.random() * totalWeight
    
    for (let i = 0; i < availableKnownIds.length; i++) {
      random -= weights[i]
      if (random <= 0) {
        const selectedId = availableKnownIds[i]
        return allWords.find(w => w.id === selectedId) || null
      }
    }
  }

  // Fallback: random selection from available words
  return availableWords[Math.floor(Math.random() * availableWords.length)]
}

/**
 * Generate multiple choice options for a vocabulary word
 */
export function generateVocabMultipleChoice(
  correct: VocabularyWord,
  direction: 'en-to-jp' | 'jp-to-en',
  count: number = 4
): string[] {
  const allWords: VocabularyWord[] = vocabularyData.allWords as VocabularyWord[]
  
  const correctAnswer = direction === 'en-to-jp' ? correct.kana : correct.english
  const choices = [correctAnswer]
  
  const available = allWords.filter(w => {
    const answer = direction === 'en-to-jp' ? w.kana : w.english
    return answer !== correctAnswer
  })

  while (choices.length < count && available.length > 0) {
    const randomIndex = Math.floor(Math.random() * available.length)
    const choice = direction === 'en-to-jp' 
      ? available[randomIndex].kana 
      : available[randomIndex].english
    
    if (!choices.includes(choice)) {
      choices.push(choice)
    }
    available.splice(randomIndex, 1)
  }

  // Shuffle choices
  return choices.sort(() => Math.random() - 0.5)
}

/**
 * Get overall vocabulary progress
 */
export function getOverallVocabProgress(): number {
  const progress = getVocabProgress()
  const totalWords = vocabularyData.totalWords
  const knownWords = Object.values(progress).filter(w => w.level > 0).length

  return totalWords > 0 ? Math.round((knownWords / totalWords) * 100) : 0
}

/**
 * Get progress by module
 */
export function getModuleProgress(moduleName: string): {
  knownWords: number
  totalWords: number
  percentage: number
  averageLevel: number
} {
  const progress = getVocabProgress()
  const modules = vocabularyData.modules as { [key: string]: any }
  const module = modules[moduleName]
  
  if (!module) {
    return { knownWords: 0, totalWords: 0, percentage: 0, averageLevel: 0 }
  }

  const moduleWords = Object.values(module.lessons).flat() as VocabularyWord[]
  const moduleWordIds = moduleWords.map(w => w.id)
  
  const knownInModule = Object.entries(progress)
    .filter(([id, known]) => 
      moduleWordIds.includes(parseInt(id)) && known.level > 0
    )

  const knownWords = knownInModule.length
  const totalWords = moduleWords.length
  const percentage = totalWords > 0 ? Math.round((knownWords / totalWords) * 100) : 0
  
  const averageLevel = knownWords > 0
    ? knownInModule.reduce((sum, [_, known]) => sum + known.level, 0) / knownWords
    : 0

  return {
    knownWords,
    totalWords,
    percentage,
    averageLevel: Math.round(averageLevel * 10) / 10
  }
}

/**
 * Get all module names
 */
export function getAllModules(): string[] {
  const modules = vocabularyData.modules as { [key: string]: any }
  return Object.keys(modules).sort()
}

/**
 * Get words by tags
 */
export function getWordsByTag(tag: string): VocabularyWord[] {
  const allWords: VocabularyWord[] = vocabularyData.allWords as VocabularyWord[]
  return allWords.filter(w => w.tags.includes(tag))
}

/**
 * Reset vocabulary progress
 */
export function resetVocabProgress(): void {
  if (typeof window === 'undefined') return
  
  localStorage.removeItem(STORAGE_KEY)
}
