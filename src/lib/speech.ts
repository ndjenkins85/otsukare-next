/**
 * Web Speech API utilities for Japanese pronunciation
 */

let speechSynthesis: SpeechSynthesis | null = null
let japaneseVoices: SpeechSynthesisVoice[] = []

/**
 * Initialize speech synthesis and load Japanese voices
 */
export function initSpeech(): void {
  if (typeof window === 'undefined') return
  
  speechSynthesis = window.speechSynthesis
  
  // Load voices (they may load asynchronously)
  const loadVoices = () => {
    japaneseVoices = speechSynthesis!.getVoices().filter(voice => 
      voice.lang.startsWith('ja')
    )
  }
  
  loadVoices()
  
  // Voices may load after the initial call
  if (speechSynthesis.onvoiceschanged !== undefined) {
    speechSynthesis.onvoiceschanged = loadVoices
  }
}

/**
 * Check if speech synthesis is available
 */
export function isSpeechAvailable(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window
}

/**
 * Get available Japanese voices
 */
export function getJapaneseVoices(): SpeechSynthesisVoice[] {
  if (!speechSynthesis) {
    initSpeech()
  }
  return japaneseVoices
}

/**
 * Speak Japanese text
 */
export function speakJapanese(
  text: string, 
  options: {
    rate?: number
    pitch?: number
    volume?: number
    voiceIndex?: number
  } = {}
): Promise<void> {
  return new Promise((resolve, reject) => {
    if (!isSpeechAvailable()) {
      reject(new Error('Speech synthesis not available'))
      return
    }

    if (!speechSynthesis) {
      initSpeech()
    }

    // Cancel any ongoing speech
    speechSynthesis!.cancel()

    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = 'ja-JP'
    utterance.rate = options.rate ?? 0.9
    utterance.pitch = options.pitch ?? 1
    utterance.volume = options.volume ?? 1

    // Select Japanese voice
    const voices = getJapaneseVoices()
    if (voices.length > 0) {
      const voiceIndex = options.voiceIndex ?? 0
      utterance.voice = voices[Math.min(voiceIndex, voices.length - 1)]
    }

    utterance.onend = () => resolve()
    utterance.onerror = (event) => reject(event)

    speechSynthesis!.speak(utterance)
  })
}

/**
 * Stop any ongoing speech
 */
export function stopSpeech(): void {
  if (speechSynthesis) {
    speechSynthesis.cancel()
  }
}

/**
 * Check if speech is currently playing
 */
export function isSpeaking(): boolean {
  return speechSynthesis ? speechSynthesis.speaking : false
}
