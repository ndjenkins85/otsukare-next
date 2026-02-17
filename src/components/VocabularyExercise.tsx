'use client'

import { useState, useEffect } from 'react'
import { VocabularyWord } from '@/types'
import { 
  getNextWord, 
  updateVocabProgress, 
  generateVocabMultipleChoice,
  getModuleProgress 
} from '@/lib/vocabSrs'
import { speakJapanese, isSpeechAvailable } from '@/lib/speech'

interface VocabularyExerciseProps {
  moduleFilter?: string
}

type ExerciseMode = 'multiple-choice-en-jp' | 'multiple-choice-jp-en' | 'written'

export default function VocabularyExercise({ moduleFilter }: VocabularyExerciseProps) {
  const [currentWord, setCurrentWord] = useState<VocabularyWord | null>(null)
  const [mode, setMode] = useState<ExerciseMode>('multiple-choice-en-jp')
  const [choices, setChoices] = useState<string[]>([])
  const [userAnswer, setUserAnswer] = useState('')
  const [showResult, setShowResult] = useState(false)
  const [isCorrect, setIsCorrect] = useState(false)
  const [stats, setStats] = useState({ knownWords: 0, totalWords: 0, percentage: 0 })
  const [speechAvailable, setSpeechAvailable] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)

  useEffect(() => {
    setSpeechAvailable(isSpeechAvailable())
    loadNextWord()
    updateStats()
  }, [moduleFilter])

  const updateStats = () => {
    if (moduleFilter && moduleFilter !== 'all') {
      setStats(getModuleProgress(moduleFilter))
    }
  }

  const loadNextWord = () => {
    const word = getNextWord(moduleFilter === 'all' ? undefined : moduleFilter)
    if (!word) return

    setCurrentWord(word)
    setUserAnswer('')
    setShowResult(false)
    
    // Randomly select exercise mode
    const modes: ExerciseMode[] = ['multiple-choice-en-jp', 'multiple-choice-jp-en', 'written']
    const randomMode = modes[Math.floor(Math.random() * modes.length)]
    setMode(randomMode)

    // Generate choices for multiple choice modes
    if (randomMode.startsWith('multiple-choice')) {
      const direction = randomMode === 'multiple-choice-en-jp' ? 'en-to-jp' : 'jp-to-en'
      const options = generateVocabMultipleChoice(word, direction, 4)
      setChoices(options)
    }
  }

  const handleMultipleChoiceAnswer = (choice: string) => {
    if (showResult || !currentWord) return

    const correctAnswer = mode === 'multiple-choice-en-jp' 
      ? currentWord.kana 
      : currentWord.english
    
    const correct = choice === correctAnswer
    setIsCorrect(correct)
    setUserAnswer(choice)
    setShowResult(true)
    updateVocabProgress(currentWord.id, correct)
    updateStats()
  }

  const handleWrittenSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (showResult || !currentWord) return

    const correctAnswer = currentWord.romanji.toLowerCase()
    const userInput = userAnswer.toLowerCase().trim()
    const correct = userInput === correctAnswer
    
    setIsCorrect(correct)
    setShowResult(true)
    updateVocabProgress(currentWord.id, correct)
    updateStats()
  }

  const handleSpeak = async () => {
    if (!currentWord || isSpeaking) return
    
    setIsSpeaking(true)
    try {
      await speakJapanese(currentWord.kana)
    } catch (error) {
      console.error('Speech failed:', error)
    } finally {
      setIsSpeaking(false)
    }
  }

  if (!currentWord) {
    return (
      <div className="text-center py-12">
        <p className="text-xl text-gray-600 dark:text-gray-400">
          No vocabulary words available
        </p>
      </div>
    )
  }

  const question = mode === 'multiple-choice-en-jp' || mode === 'written'
    ? currentWord.english
    : currentWord.kana

  const correctAnswer = mode === 'multiple-choice-en-jp'
    ? currentWord.kana
    : mode === 'multiple-choice-jp-en'
    ? currentWord.english
    : currentWord.romanji

  return (
    <div className="max-w-2xl mx-auto">
      {/* Stats Bar */}
      {moduleFilter && moduleFilter !== 'all' && (
        <div className="mb-6 bg-white dark:bg-gray-800 rounded-lg p-4 shadow">
          <div className="flex justify-between text-sm mb-2">
            <span>Module Progress</span>
            <span className="font-semibold">{stats.percentage}%</span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-cherry-pink to-zen-blue h-2 rounded-full transition-all duration-500"
              style={{ width: `${stats.percentage}%` }}
            />
          </div>
          <div className="text-xs text-gray-600 dark:text-gray-400 mt-1">
            {stats.knownWords} / {stats.totalWords} words learned
          </div>
        </div>
      )}

      {/* Exercise Card */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg border border-gray-200 dark:border-gray-700">
        <div className="text-center mb-8">
          <div className="text-sm text-gray-500 dark:text-gray-400 mb-2">
            {mode === 'written' 
              ? 'Type the romanji' 
              : mode === 'multiple-choice-en-jp'
              ? 'English → Japanese'
              : 'Japanese → English'
            }
          </div>
          
          <div className="flex items-center justify-center gap-4 mb-4">
            <h2 className="text-4xl font-bold japanese">
              {question}
            </h2>
            
            {speechAvailable && mode.includes('jp') && (
              <button
                onClick={handleSpeak}
                disabled={isSpeaking}
                className="p-3 rounded-full bg-zen-blue hover:bg-blue-600 text-white transition-colors disabled:opacity-50"
                aria-label="Speak Japanese"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L4.586 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.586l3.707-3.707a1 1 0 011.09-.217zM14.657 2.929a1 1 0 011.414 0A9.972 9.972 0 0119 10a9.972 9.972 0 01-2.929 7.071 1 1 0 01-1.414-1.414A7.971 7.971 0 0017 10c0-2.21-.894-4.208-2.343-5.657a1 1 0 010-1.414zm-2.829 2.828a1 1 0 011.415 0A5.983 5.983 0 0115 10a5.984 5.984 0 01-1.757 4.243 1 1 0 01-1.415-1.415A3.984 3.984 0 0013 10a3.983 3.983 0 00-1.172-2.828 1 1 0 010-1.415z" clipRule="evenodd" />
                </svg>
              </button>
            )}
          </div>
        </div>

        {/* Multiple Choice Options */}
        {mode.startsWith('multiple-choice') && (
          <div className="grid grid-cols-1 gap-3">
            {choices.map((choice, index) => {
              const isSelected = userAnswer === choice
              const isCorrectChoice = showResult && choice === correctAnswer
              const isWrongChoice = showResult && isSelected && !isCorrect
              
              return (
                <button
                  key={index}
                  onClick={() => handleMultipleChoiceAnswer(choice)}
                  disabled={showResult}
                  className={`
                    p-4 rounded-lg border-2 transition-all japanese text-lg font-medium
                    ${!showResult && 'hover:border-zen-blue hover:bg-zen-blue/5'}
                    ${isCorrectChoice && 'border-green-500 bg-green-50 dark:bg-green-900/20'}
                    ${isWrongChoice && 'border-red-500 bg-red-50 dark:bg-red-900/20'}
                    ${!showResult && 'border-gray-300 dark:border-gray-600'}
                    disabled:cursor-not-allowed
                  `}
                >
                  {choice}
                </button>
              )
            })}
          </div>
        )}

        {/* Written Response */}
        {mode === 'written' && (
          <form onSubmit={handleWrittenSubmit} className="space-y-4">
            <input
              type="text"
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              disabled={showResult}
              className="w-full p-4 text-lg border-2 border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 focus:border-zen-blue focus:ring-2 focus:ring-zen-blue/20 disabled:opacity-50"
              placeholder="Type romanji..."
              autoComplete="off"
              autoFocus
            />
            
            {!showResult && (
              <button
                type="submit"
                className="w-full bg-zen-blue hover:bg-blue-600 text-white font-semibold py-3 rounded-lg transition-colors"
              >
                Submit
              </button>
            )}
          </form>
        )}

        {/* Result Display */}
        {showResult && (
          <div className="mt-6 space-y-4">
            <div className={`p-4 rounded-lg ${isCorrect ? 'bg-green-50 dark:bg-green-900/20' : 'bg-red-50 dark:bg-red-900/20'}`}>
              <div className="flex items-center gap-2 mb-2">
                {isCorrect ? (
                  <>
                    <svg className="w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="font-semibold text-green-600">Correct!</span>
                  </>
                ) : (
                  <>
                    <svg className="w-6 h-6 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                    <span className="font-semibold text-red-600">Incorrect</span>
                  </>
                )}
              </div>
              
              {!isCorrect && (
                <div className="text-sm">
                  <p className="mb-1">Correct answer: <span className="font-bold japanese">{correctAnswer}</span></p>
                </div>
              )}
              
              <div className="mt-3 pt-3 border-t border-gray-300 dark:border-gray-600">
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <span className="text-gray-600 dark:text-gray-400">English:</span>
                    <span className="ml-2 font-medium">{currentWord.english}</span>
                  </div>
                  <div>
                    <span className="text-gray-600 dark:text-gray-400">Kana:</span>
                    <span className="ml-2 font-medium japanese">{currentWord.kana}</span>
                  </div>
                  {currentWord.kanji && (
                    <div>
                      <span className="text-gray-600 dark:text-gray-400">Kanji:</span>
                      <span className="ml-2 font-medium japanese">{currentWord.kanji}</span>
                    </div>
                  )}
                  <div>
                    <span className="text-gray-600 dark:text-gray-400">Romanji:</span>
                    <span className="ml-2 font-medium">{currentWord.romanji}</span>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={loadNextWord}
              className="w-full bg-gradient-to-r from-cherry-pink to-zen-blue hover:from-pink-600 hover:to-blue-600 text-white font-semibold py-3 rounded-lg transition-all"
            >
              Next Word
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
