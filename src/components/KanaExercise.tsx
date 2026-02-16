'use client'

import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { KanaCharacter, KanaType, ExerciseType } from '@/types'
import { 
  getNextKana, 
  generateMultipleChoice, 
  updateKanaProgress, 
  getKanaStats 
} from '@/lib/srs'

interface KanaExerciseProps {
  type: KanaType
}

export default function KanaExercise({ type: kanaType }: KanaExerciseProps) {
  const router = useRouter()
  
  const [currentKana, setCurrentKana] = useState<KanaCharacter | null>(null)
  const [exerciseType, setExerciseType] = useState<ExerciseType>('multiple-choice')
  const [choices, setChoices] = useState<string[]>([])
  const [userAnswer, setUserAnswer] = useState('')
  const [feedback, setFeedback] = useState<{
    show: boolean
    correct: boolean
    message: string
  }>({ show: false, correct: false, message: '' })
  const [stats, setStats] = useState({
    totalKana: 0,
    knownKana: 0,
    totalTokens: 0,
    averageLevel: 0,
    progressPercent: 0,
  })

  // Validate kana type
  useEffect(() => {
    if (kanaType !== 'hiragana' && kanaType !== 'katakana') {
      router.push('/')
    }
  }, [kanaType, router])

  // Load next kana
  const loadNextKana = () => {
    const nextKana = getNextKana(kanaType)
    if (nextKana) {
      setCurrentKana(nextKana)
      
      // Randomly choose exercise type
      const type: ExerciseType = Math.random() < 0.5 ? 'multiple-choice' : 'written-response'
      setExerciseType(type)
      
      if (type === 'multiple-choice') {
        setChoices(generateMultipleChoice(nextKana, kanaType))
      } else {
        setChoices([])
      }
      
      setUserAnswer('')
      setFeedback({ show: false, correct: false, message: '' })
      setStats(getKanaStats(kanaType))
    }
  }

  useEffect(() => {
    loadNextKana()
  }, [kanaType])

  const handleSubmit = (answer: string) => {
    if (!currentKana) return

    const correct = answer.toLowerCase().trim() === currentKana.romanji.toLowerCase()
    
    updateKanaProgress(kanaType, currentKana.kana, correct)
    
    setFeedback({
      show: true,
      correct,
      message: correct 
        ? '🎉 Correct!' 
        : `❌ Incorrect. The answer is "${currentKana.romanji}"`,
    })

    // Auto-advance after 1.5 seconds
    setTimeout(() => {
      loadNextKana()
    }, 1500)
  }

  const handleMultipleChoice = (choice: string) => {
    if (feedback.show) return
    setUserAnswer(choice)
    handleSubmit(choice)
  }

  const handleWrittenSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (userAnswer.trim() && !feedback.show) {
      handleSubmit(userAnswer)
    }
  }

  if (!currentKana) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-pulse-slow text-4xl mb-4">
            {kanaType === 'hiragana' ? 'あ' : 'ア'}
          </div>
          <p className="text-gray-600 dark:text-gray-400">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      {/* Header Stats */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-3xl font-bold capitalize">
            {kanaType === 'hiragana' ? (
              <>
                <span className="japanese text-cherry-pink">ひらがな</span>
                <span className="ml-2">Hiragana</span>
              </>
            ) : (
              <>
                <span className="japanese text-zen-blue">カタカナ</span>
                <span className="ml-2">Katakana</span>
              </>
            )}
          </h1>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-4 text-center border border-gray-200 dark:border-gray-700">
            <div className="text-2xl font-bold text-cherry-pink">{stats.knownKana}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Known</div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg p-4 text-center border border-gray-200 dark:border-gray-700">
            <div className="text-2xl font-bold text-zen-blue">{stats.totalKana}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Total</div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg p-4 text-center border border-gray-200 dark:border-gray-700">
            <div className="text-2xl font-bold text-purple-500">{stats.totalTokens}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Tokens</div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg p-4 text-center border border-gray-200 dark:border-gray-700">
            <div className="text-2xl font-bold text-green-500">{stats.progressPercent}%</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Progress</div>
          </div>
        </div>

        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
          <div 
            className={`h-3 rounded-full transition-all duration-500 ${
              kanaType === 'hiragana' 
                ? 'bg-gradient-to-r from-cherry-pink to-pink-400' 
                : 'bg-gradient-to-r from-zen-blue to-blue-400'
            }`}
            style={{ width: `${stats.progressPercent}%` }}
          />
        </div>
      </div>

      {/* Exercise Card */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-8 md:p-12 shadow-xl border border-gray-200 dark:border-gray-700 animate-fadeIn">
        <div className="text-center mb-8">
          <div className="text-sm text-gray-500 dark:text-gray-400 mb-4 uppercase tracking-wide">
            {exerciseType === 'multiple-choice' ? 'Multiple Choice' : 'Type the Answer'}
          </div>
          
          <div className={`japanese text-8xl md:text-9xl font-bold mb-6 ${
            feedback.show 
              ? feedback.correct 
                ? 'text-green-500' 
                : 'text-red-500'
              : kanaType === 'hiragana' 
                ? 'text-cherry-pink' 
                : 'text-zen-blue'
          } transition-colors duration-300`}>
            {currentKana.kana}
          </div>

          {feedback.show && (
            <div className={`text-xl font-semibold mb-4 animate-fadeIn ${
              feedback.correct ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
            }`}>
              {feedback.message}
            </div>
          )}
        </div>

        {/* Multiple Choice */}
        {exerciseType === 'multiple-choice' && (
          <div className="grid grid-cols-2 gap-4">
            {choices.map((choice, index) => (
              <button
                key={index}
                onClick={() => handleMultipleChoice(choice)}
                disabled={feedback.show}
                className={`py-4 px-6 rounded-xl font-semibold text-lg transition-all transform hover:scale-105 ${
                  feedback.show && choice === currentKana.romanji
                    ? 'bg-green-500 text-white'
                    : feedback.show && choice === userAnswer
                      ? 'bg-red-500 text-white'
                      : 'bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200'
                } ${feedback.show ? 'cursor-not-allowed' : 'cursor-pointer'}`}
              >
                {choice}
              </button>
            ))}
          </div>
        )}

        {/* Written Response */}
        {exerciseType === 'written-response' && (
          <form onSubmit={handleWrittenSubmit} className="max-w-md mx-auto">
            <input
              type="text"
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              disabled={feedback.show}
              placeholder="Type romanji..."
              autoFocus
              className="w-full px-6 py-4 text-xl text-center rounded-xl bg-gray-100 dark:bg-gray-700 border-2 border-gray-300 dark:border-gray-600 focus:border-cherry-pink dark:focus:border-zen-blue focus:outline-none mb-4 disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={!userAnswer.trim() || feedback.show}
              className={`w-full py-4 rounded-xl font-semibold text-lg transition-all ${
                !userAnswer.trim() || feedback.show
                  ? 'bg-gray-300 dark:bg-gray-700 text-gray-500 cursor-not-allowed'
                  : kanaType === 'hiragana'
                    ? 'bg-cherry-pink hover:bg-pink-600 text-white transform hover:scale-105'
                    : 'bg-zen-blue hover:bg-blue-600 text-white transform hover:scale-105'
              }`}
            >
              Submit
            </button>
          </form>
        )}
      </div>

      {/* Skip button */}
      {!feedback.show && (
        <div className="text-center mt-6">
          <button
            onClick={loadNextKana}
            className="text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 text-sm underline"
          >
            Skip this one
          </button>
        </div>
      )}
    </div>
  )
}
