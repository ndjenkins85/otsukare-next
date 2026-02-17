'use client'

import { useState, useEffect } from 'react'
import { Sentence } from '@/types'
import { 
  getNextSentence, 
  updateSentenceProgress, 
  fillSentencePlaceholders,
  getSentenceStats
} from '@/lib/sentenceSrs'
import { speakJapanese, isSpeechAvailable } from '@/lib/speech'

type ExerciseMode = 'en-to-jp' | 'jp-to-en' | 'fill-blank'

export default function SentenceExercise() {
  const [currentSentence, setCurrentSentence] = useState<Sentence | null>(null)
  const [filledEnglish, setFilledEnglish] = useState('')
  const [filledJapanese, setFilledJapanese] = useState('')
  const [mode, setMode] = useState<ExerciseMode>('en-to-jp')
  const [userAnswer, setUserAnswer] = useState('')
  const [showResult, setShowResult] = useState(false)
  const [isCorrect, setIsCorrect] = useState(false)
  const [stats, setStats] = useState({ knownSentences: 0, totalSentences: 0, progressPercent: 0 })
  const [speechAvailable, setSpeechAvailable] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)

  useEffect(() => {
    setSpeechAvailable(isSpeechAvailable())
    loadNextSentence()
    updateStats()
  }, [])

  const updateStats = () => {
    setStats(getSentenceStats())
  }

  const loadNextSentence = () => {
    const sentence = getNextSentence()
    if (!sentence) return

    const { filledEnglish: en, filledJapanese: jp } = fillSentencePlaceholders(sentence)
    
    setCurrentSentence(sentence)
    setFilledEnglish(en)
    setFilledJapanese(jp)
    setUserAnswer('')
    setShowResult(false)
    
    // Randomly select exercise mode
    const modes: ExerciseMode[] = ['en-to-jp', 'jp-to-en']
    setMode(modes[Math.floor(Math.random() * modes.length)])
  }

  const normalizeAnswer = (text: string): string => {
    return text.toLowerCase().trim().replace(/[,\.!?]/g, '')
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (showResult || !currentSentence) return

    const correctAnswer = mode === 'en-to-jp' ? filledJapanese : filledEnglish
    const userInput = normalizeAnswer(userAnswer)
    const correct = normalizeAnswer(correctAnswer)
    
    // For Japanese, be a bit more lenient with spacing
    const isMatch = mode === 'en-to-jp'
      ? userInput.replace(/\s/g, '') === correct.replace(/\s/g, '')
      : userInput === correct
    
    setIsCorrect(isMatch)
    setShowResult(true)
    updateSentenceProgress(currentSentence.id, isMatch)
    updateStats()
  }

  const handleSpeak = async (text: string) => {
    if (isSpeaking) return
    
    setIsSpeaking(true)
    try {
      await speakJapanese(text)
    } catch (error) {
      console.error('Speech failed:', error)
    } finally {
      setIsSpeaking(false)
    }
  }

  if (!currentSentence) {
    return (
      <div className="text-center py-12">
        <p className="text-xl text-gray-600 dark:text-gray-400">
          No sentence templates available
        </p>
      </div>
    )
  }

  const question = mode === 'en-to-jp' ? filledEnglish : filledJapanese
  const correctAnswer = mode === 'en-to-jp' ? filledJapanese : filledEnglish

  return (
    <div className="max-w-3xl mx-auto">
      {/* Stats Bar */}
      <div className="mb-6 bg-white dark:bg-gray-800 rounded-lg p-4 shadow">
        <div className="flex justify-between text-sm mb-2">
          <span>Sentence Progress</span>
          <span className="font-semibold">{stats.progressPercent}%</span>
        </div>
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
          <div 
            className="bg-gradient-to-r from-cherry-pink to-zen-blue h-2 rounded-full transition-all duration-500"
            style={{ width: `${stats.progressPercent}%` }}
          />
        </div>
        <div className="text-xs text-gray-600 dark:text-gray-400 mt-1">
          {stats.knownSentences} / {stats.totalSentences} patterns learned
        </div>
      </div>

      {/* Exercise Card */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg border border-gray-200 dark:border-gray-700">
        <div className="text-center mb-8">
          <div className="text-sm text-gray-500 dark:text-gray-400 mb-4">
            {mode === 'en-to-jp' ? 'Translate to Japanese' : 'Translate to English'}
          </div>
          
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="bg-gradient-to-r from-cherry-pink/10 to-zen-blue/10 dark:from-cherry-pink/5 dark:to-zen-blue/5 rounded-lg p-6 max-w-xl">
              <p className={`text-2xl font-medium ${mode === 'jp-to-en' ? 'japanese' : ''}`}>
                {question}
              </p>
            </div>
            
            {speechAvailable && mode === 'jp-to-en' && (
              <button
                onClick={() => handleSpeak(filledJapanese)}
                disabled={isSpeaking}
                className="p-3 rounded-full bg-zen-blue hover:bg-blue-600 text-white transition-colors disabled:opacity-50 flex-shrink-0"
                aria-label="Speak Japanese"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L4.586 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.586l3.707-3.707a1 1 0 011.09-.217zM14.657 2.929a1 1 0 011.414 0A9.972 9.972 0 0119 10a9.972 9.972 0 01-2.929 7.071 1 1 0 01-1.414-1.414A7.971 7.971 0 0017 10c0-2.21-.894-4.208-2.343-5.657a1 1 0 010-1.414zm-2.829 2.828a1 1 0 011.415 0A5.983 5.983 0 0115 10a5.984 5.984 0 01-1.757 4.243 1 1 0 01-1.415-1.415A3.984 3.984 0 0013 10a3.983 3.983 0 00-1.172-2.828 1 1 0 010-1.415z" clipRule="evenodd" />
                </svg>
              </button>
            )}
          </div>
        </div>

        {/* Answer Input */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-600 dark:text-gray-400 mb-2">
              Your translation:
            </label>
            <textarea
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              disabled={showResult}
              rows={3}
              className={`
                w-full p-4 text-lg border-2 border-gray-300 dark:border-gray-600 rounded-lg 
                bg-white dark:bg-gray-700 focus:border-zen-blue focus:ring-2 focus:ring-zen-blue/20 
                disabled:opacity-50 resize-none
                ${mode === 'en-to-jp' ? 'japanese' : ''}
              `}
              placeholder={mode === 'en-to-jp' ? 'Type in Japanese...' : 'Type in English...'}
              autoComplete="off"
              autoFocus
            />
          </div>
          
          {!showResult && (
            <button
              type="submit"
              disabled={!userAnswer.trim()}
              className="w-full bg-zen-blue hover:bg-blue-600 disabled:bg-gray-400 text-white font-semibold py-3 rounded-lg transition-colors"
            >
              Check Answer
            </button>
          )}
        </form>

        {/* Result Display */}
        {showResult && (
          <div className="mt-6 space-y-4">
            <div className={`p-6 rounded-lg ${isCorrect ? 'bg-green-50 dark:bg-green-900/20' : 'bg-red-50 dark:bg-red-900/20'}`}>
              <div className="flex items-center gap-2 mb-4">
                {isCorrect ? (
                  <>
                    <svg className="w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="font-semibold text-green-600">Excellent!</span>
                  </>
                ) : (
                  <>
                    <svg className="w-6 h-6 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                    <span className="font-semibold text-red-600">Not quite right</span>
                  </>
                )}
              </div>
              
              <div className="space-y-3">
                <div className="bg-white dark:bg-gray-800 rounded p-4">
                  <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Correct answer:</div>
                  <div className={`text-lg font-medium ${mode === 'en-to-jp' ? 'japanese' : ''} flex items-center gap-3`}>
                    {correctAnswer}
                    {speechAvailable && mode === 'en-to-jp' && (
                      <button
                        onClick={() => handleSpeak(correctAnswer)}
                        disabled={isSpeaking}
                        className="p-2 rounded-full bg-zen-blue hover:bg-blue-600 text-white transition-colors disabled:opacity-50"
                        aria-label="Speak answer"
                      >
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L4.586 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.586l3.707-3.707a1 1 0 011.09-.217zM14.657 2.929a1 1 0 011.414 0A9.972 9.972 0 0119 10a9.972 9.972 0 01-2.929 7.071 1 1 0 01-1.414-1.414A7.971 7.971 0 0017 10c0-2.21-.894-4.208-2.343-5.657a1 1 0 010-1.414zm-2.829 2.828a1 1 0 011.415 0A5.983 5.983 0 0115 10a5.984 5.984 0 01-1.757 4.243 1 1 0 01-1.415-1.415A3.984 3.984 0 0013 10a3.983 3.983 0 00-1.172-2.828 1 1 0 010-1.415z" clipRule="evenodd" />
                        </svg>
                      </button>
                    )}
                  </div>
                </div>
                
                {!isCorrect && (
                  <div className="bg-white dark:bg-gray-800 rounded p-4">
                    <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Your answer:</div>
                    <div className={`text-lg ${mode === 'en-to-jp' ? 'japanese' : ''}`}>
                      {userAnswer}
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-gray-300 dark:border-gray-600">
                  <div>
                    <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">English</div>
                    <div className="text-sm">{filledEnglish}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Japanese</div>
                    <div className="text-sm japanese">{filledJapanese}</div>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={loadNextSentence}
              className="w-full bg-gradient-to-r from-cherry-pink to-zen-blue hover:from-pink-600 hover:to-blue-600 text-white font-semibold py-3 rounded-lg transition-all"
            >
              Next Sentence
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
