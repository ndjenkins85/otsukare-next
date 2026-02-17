'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { getKanaProgress } from '@/lib/srs'
import { getOverallVocabProgress } from '@/lib/vocabSrs'
import { getOverallSentenceProgress } from '@/lib/sentenceSrs'

export default function Home() {
  const [hiraganaProgress, setHiraganaProgress] = useState(0)
  const [katakanaProgress, setKatakanaProgress] = useState(0)
  const [vocabProgress, setVocabProgress] = useState(0)
  const [sentenceProgress, setSentenceProgress] = useState(0)

  useEffect(() => {
    const progress = getKanaProgress()
    setHiraganaProgress(progress.hiragana)
    setKatakanaProgress(progress.katakana)
    setVocabProgress(getOverallVocabProgress())
    setSentenceProgress(getOverallSentenceProgress())
  }, [])

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      {/* Hero Section */}
      <div className="text-center mb-16 animate-fadeIn">
        <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-cherry-pink to-zen-blue bg-clip-text text-transparent">
          お疲れ様
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-4">
          Master Japanese with Spaced Repetition
        </p>
        <p className="text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
          Learn hiragana, katakana, vocabulary, and sentence patterns through scientifically-proven 
          spaced repetition. No signup required — start learning instantly.
        </p>
      </div>

      {/* Progress Overview */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
          <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
            <span className="japanese text-3xl">あ</span>
            Hiragana
          </h3>
          <div className="mb-4">
            <div className="flex justify-between text-sm mb-2">
              <span>Progress</span>
              <span className="font-semibold">{hiraganaProgress}%</span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
              <div 
                className="bg-gradient-to-r from-cherry-pink to-pink-400 h-3 rounded-full transition-all duration-500"
                style={{ width: `${hiraganaProgress}%` }}
              />
            </div>
          </div>
          <Link 
            href="/kana/hiragana"
            className="block w-full text-center bg-cherry-pink hover:bg-pink-600 text-white font-semibold py-3 rounded-lg transition-colors"
          >
            Practice
          </Link>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
          <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
            <span className="japanese text-3xl">ア</span>
            Katakana
          </h3>
          <div className="mb-4">
            <div className="flex justify-between text-sm mb-2">
              <span>Progress</span>
              <span className="font-semibold">{katakanaProgress}%</span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
              <div 
                className="bg-gradient-to-r from-zen-blue to-blue-400 h-3 rounded-full transition-all duration-500"
                style={{ width: `${katakanaProgress}%` }}
              />
            </div>
          </div>
          <Link 
            href="/kana/katakana"
            className="block w-full text-center bg-zen-blue hover:bg-blue-600 text-white font-semibold py-3 rounded-lg transition-colors"
          >
            Practice
          </Link>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
          <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
            <span className="japanese text-3xl">言</span>
            Vocabulary
          </h3>
          <div className="mb-4">
            <div className="flex justify-between text-sm mb-2">
              <span>Progress</span>
              <span className="font-semibold">{vocabProgress}%</span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
              <div 
                className="bg-gradient-to-r from-cherry-pink to-zen-blue h-3 rounded-full transition-all duration-500"
                style={{ width: `${vocabProgress}%` }}
              />
            </div>
          </div>
          <Link 
            href="/vocabulary"
            className="block w-full text-center bg-gradient-to-r from-cherry-pink to-zen-blue hover:from-pink-600 hover:to-blue-600 text-white font-semibold py-3 rounded-lg transition-colors"
          >
            Practice
          </Link>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
          <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
            <span className="japanese text-3xl">文</span>
            Sentences
          </h3>
          <div className="mb-4">
            <div className="flex justify-between text-sm mb-2">
              <span>Progress</span>
              <span className="font-semibold">{sentenceProgress}%</span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
              <div 
                className="bg-gradient-to-r from-zen-blue to-purple-500 h-3 rounded-full transition-all duration-500"
                style={{ width: `${sentenceProgress}%` }}
              />
            </div>
          </div>
          <Link 
            href="/sentences"
            className="block w-full text-center bg-zen-blue hover:bg-blue-600 text-white font-semibold py-3 rounded-lg transition-colors"
          >
            Practice
          </Link>
        </div>
      </div>

      {/* Features */}
      <div className="grid md:grid-cols-3 gap-6 mb-12">
        <div className="text-center p-6">
          <div className="text-4xl mb-3">🧠</div>
          <h3 className="text-lg font-semibold mb-2">Spaced Repetition</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Learn efficiently with scientifically-proven SRS algorithm
          </p>
        </div>
        <div className="text-center p-6">
          <div className="text-4xl mb-3">📱</div>
          <h3 className="text-lg font-semibold mb-2">Mobile-First</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Practice anywhere, anytime on any device
          </p>
        </div>
        <div className="text-center p-6">
          <div className="text-4xl mb-3">🎯</div>
          <h3 className="text-lg font-semibold mb-2">Instant Start</h3>
          <p className="text-gray-600 dark:text-gray-400">
            No signup required — start learning immediately
          </p>
        </div>
      </div>

      {/* How it Works */}
      <div className="bg-gradient-to-r from-cherry-pink/10 to-zen-blue/10 dark:from-cherry-pink/5 dark:to-zen-blue/5 rounded-xl p-8 mb-12">
        <h2 className="text-2xl font-bold mb-6 text-center">How It Works</h2>
        <div className="grid md:grid-cols-4 gap-6 text-center">
          <div>
            <div className="text-3xl font-bold text-cherry-pink mb-2">1</div>
            <p className="text-sm">Choose a learning track</p>
          </div>
          <div>
            <div className="text-3xl font-bold text-cherry-pink mb-2">2</div>
            <p className="text-sm">Practice with exercises</p>
          </div>
          <div>
            <div className="text-3xl font-bold text-zen-blue mb-2">3</div>
            <p className="text-sm">Review based on performance</p>
          </div>
          <div>
            <div className="text-3xl font-bold text-zen-blue mb-2">4</div>
            <p className="text-sm">Master through repetition</p>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="text-center">
        <p className="text-gray-600 dark:text-gray-400 mb-4">
          Ready to start your Japanese learning journey?
        </p>
        <Link 
          href="/kana/hiragana"
          className="inline-block bg-gradient-to-r from-cherry-pink to-zen-blue hover:from-pink-600 hover:to-blue-600 text-white font-semibold px-8 py-4 rounded-lg transition-all transform hover:scale-105"
        >
          Start Learning Now
        </Link>
      </div>
    </div>
  )
}
