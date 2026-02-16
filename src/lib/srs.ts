import { KanaCharacter, KanaKnown, SRSProgress, KanaType } from '@/types'
import kanaData from '@/data/kana.json'

const STORAGE_KEY_PREFIX = 'otsukare_srs_'

/**
 * Get SRS progress for a specific kana type from localStorage
 */
export function getSRSProgress(kanaType: KanaType): SRSProgress {
  if (typeof window === 'undefined') return {}
  
  const stored = localStorage.getItem(`${STORAGE_KEY_PREFIX}${kanaType}`)
  return stored ? JSON.parse(stored) : {}
}

/**
 * Save SRS progress to localStorage
 */
export function saveSRSProgress(kanaType: KanaType, progress: SRSProgress): void {
  if (typeof window === 'undefined') return
  
  localStorage.setItem(`${STORAGE_KEY_PREFIX}${kanaType}`, JSON.stringify(progress))
}

/**
 * Update a single kana's progress after an exercise
 */
export function updateKanaProgress(
  kanaType: KanaType,
  kana: string,
  correct: boolean
): void {
  const progress = getSRSProgress(kanaType)
  const existing = progress[kana]

  if (correct) {
    progress[kana] = {
      kana,
      level: existing ? existing.level + 1 : 1,
      tokens: existing ? existing.tokens + 1 : 1,
      lastPracticed: Date.now(),
    }
  } else {
    progress[kana] = {
      kana,
      level: 0,
      tokens: existing ? Math.max(0, existing.tokens - 1) : 0,
      lastPracticed: Date.now(),
    }
  }

  saveSRSProgress(kanaType, progress)
}

/**
 * Get the next kana character to practice using SRS algorithm
 */
export function getNextKana(kanaType: KanaType): KanaCharacter | null {
  const allKana: KanaCharacter[] = kanaType === 'hiragana' 
    ? kanaData.hiragana 
    : kanaData.katakana
  
  if (allKana.length === 0) return null

  const progress = getSRSProgress(kanaType)
  const knownKana = Object.keys(progress)

  // 10% chance to introduce a completely new kana
  if (Math.random() < 0.1 || knownKana.length < 16) {
    const unknownKana = allKana.filter(k => !knownKana.includes(k.kana))
    if (unknownKana.length > 0) {
      return unknownKana[Math.floor(Math.random() * unknownKana.length)]
    }
  }

  // If we have at least 16 known kana, use weighted selection
  if (knownKana.length >= 16) {
    const levels = knownKana.map(k => progress[k].level)
    const maxLevel = Math.max(...levels)
    
    // Weight by (maxLevel - level + 1)^3 to heavily favor lower levels
    const weights = knownKana.map(k => {
      const level = progress[k].level
      return Math.pow(maxLevel - level + 1, 3)
    })
    
    const totalWeight = weights.reduce((sum, w) => sum + w, 0)
    let random = Math.random() * totalWeight
    
    for (let i = 0; i < knownKana.length; i++) {
      random -= weights[i]
      if (random <= 0) {
        const selectedKana = knownKana[i]
        return allKana.find(k => k.kana === selectedKana) || null
      }
    }
  }

  // Fallback: random selection
  return allKana[Math.floor(Math.random() * allKana.length)]
}

/**
 * Generate multiple choice options for a kana character
 */
export function generateMultipleChoice(
  correct: KanaCharacter,
  kanaType: KanaType,
  count: number = 4
): string[] {
  const allKana: KanaCharacter[] = kanaType === 'hiragana' 
    ? kanaData.hiragana 
    : kanaData.katakana

  const choices = [correct.romanji]
  const available = allKana.filter(k => k.romanji !== correct.romanji)

  while (choices.length < count && available.length > 0) {
    const randomIndex = Math.floor(Math.random() * available.length)
    const choice = available[randomIndex].romanji
    if (!choices.includes(choice)) {
      choices.push(choice)
    }
    available.splice(randomIndex, 1)
  }

  // Shuffle choices
  return choices.sort(() => Math.random() - 0.5)
}

/**
 * Get overall progress percentage for a kana type
 */
export function getKanaProgress(): { hiragana: number; katakana: number } {
  const hiraganaProgress = getSRSProgress('hiragana')
  const katakanaProgress = getSRSProgress('katakana')

  const hiraganaTotal = kanaData.hiragana.length
  const katakanaTotal = kanaData.katakana.length

  const hiraganaKnown = Object.values(hiraganaProgress).filter(k => k.level > 0).length
  const katakanaKnown = Object.values(katakanaProgress).filter(k => k.level > 0).length

  return {
    hiragana: hiraganaTotal > 0 ? Math.round((hiraganaKnown / hiraganaTotal) * 100) : 0,
    katakana: katakanaTotal > 0 ? Math.round((katakanaKnown / katakanaTotal) * 100) : 0,
  }
}

/**
 * Get detailed statistics for a kana type
 */
export function getKanaStats(kanaType: KanaType) {
  const progress = getSRSProgress(kanaType)
  const allKana = kanaType === 'hiragana' ? kanaData.hiragana : kanaData.katakana

  const totalKana = allKana.length
  const knownKana = Object.values(progress).filter(k => k.level > 0).length
  const totalTokens = Object.values(progress).reduce((sum, k) => sum + k.tokens, 0)
  const averageLevel = knownKana > 0
    ? Object.values(progress).reduce((sum, k) => sum + k.level, 0) / knownKana
    : 0

  return {
    totalKana,
    knownKana,
    totalTokens,
    averageLevel: Math.round(averageLevel * 10) / 10,
    progressPercent: Math.round((knownKana / totalKana) * 100),
  }
}

/**
 * Reset all progress for a kana type
 */
export function resetProgress(kanaType: KanaType): void {
  if (typeof window === 'undefined') return
  
  localStorage.removeItem(`${STORAGE_KEY_PREFIX}${kanaType}`)
}
