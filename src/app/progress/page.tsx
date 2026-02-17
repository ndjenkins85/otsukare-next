'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { getKanaProgress, getKanaStats } from '@/lib/srs'
import { getOverallVocabProgress, getAllModules, getModuleProgress } from '@/lib/vocabSrs'
import { getSentenceStats } from '@/lib/sentenceSrs'

export default function ProgressPage() {
  const [kanaProgress, setKanaProgress] = useState({ hiragana: 0, katakana: 0 })
  const [hiraganaStats, setHiraganaStats] = useState<any>({})
  const [katakanaStats, setKatakanaStats] = useState<any>({})
  const [vocabProgress, setVocabProgress] = useState(0)
  const [sentenceStats, setSentenceStats] = useState<any>({})
  const [moduleProgress, setModuleProgress] = useState<{ [key: string]: any }>({})

  useEffect(() => {
    // Kana stats
    setKanaProgress(getKanaProgress())
    setHiraganaStats(getKanaStats('hiragana'))
    setKatakanaStats(getKanaStats('katakana'))

    // Vocabulary stats
    setVocabProgress(getOverallVocabProgress())
    const modules = getAllModules()
    const modStats: { [key: string]: any } = {}
    modules.forEach(mod => {
      modStats[mod] = getModuleProgress(mod)
    })
    setModuleProgress(modStats)

    // Sentence stats
    setSentenceStats(getSentenceStats())
  }, [])

  const totalKnownItems = 
    (hiraganaStats.knownKana || 0) + 
    (katakanaStats.knownKana || 0) + 
    Object.values(moduleProgress).reduce((sum: number, mod: any) => sum + mod.knownWords, 0) +
    (sentenceStats.knownSentences || 0)

  const totalTokens = 
    (hiraganaStats.totalTokens || 0) + 
    (katakanaStats.totalTokens || 0) +
    (sentenceStats.totalTokens || 0)

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <div className="text-center mb-12 animate-fadeIn">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-cherry-pink to-zen-blue bg-clip-text text-transparent">
          Your Progress
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300">
          Track your Japanese learning journey
        </p>
      </div>

      {/* Overall Stats */}
      <div className="grid md:grid-cols-3 gap-6 mb-12">
        <div className="bg-gradient-to-br from-cherry-pink to-pink-400 rounded-xl p-6 text-white shadow-lg">
          <div className="text-4xl font-bold mb-2">{totalKnownItems}</div>
          <div className="text-sm opacity-90">Total Items Learned</div>
        </div>
        
        <div className="bg-gradient-to-br from-zen-blue to-blue-400 rounded-xl p-6 text-white shadow-lg">
          <div className="text-4xl font-bold mb-2">{totalTokens}</div>
          <div className="text-sm opacity-90">Total Practice Sessions</div>
        </div>
        
        <div className="bg-gradient-to-br from-purple-500 to-purple-400 rounded-xl p-6 text-white shadow-lg">
          <div className="text-4xl font-bold mb-2">
            {Math.round((kanaProgress.hiragana + kanaProgress.katakana + vocabProgress + (sentenceStats.progressPercent || 0)) / 4)}%
          </div>
          <div className="text-sm opacity-90">Average Progress</div>
        </div>
      </div>

      {/* Kana Progress */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 mb-6">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <span className="japanese text-3xl">あア</span>
          Kana Mastery
        </h2>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <span className="japanese text-2xl">あ</span>
                Hiragana
              </h3>
              <Link 
                href="/kana/hiragana"
                className="text-cherry-pink hover:text-pink-600 text-sm font-medium"
              >
                Practice →
              </Link>
            </div>
            <div className="mb-3">
              <div className="flex justify-between text-sm mb-1">
                <span>Progress</span>
                <span className="font-semibold">{kanaProgress.hiragana}%</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                <div 
                  className="bg-gradient-to-r from-cherry-pink to-pink-400 h-3 rounded-full transition-all duration-500"
                  style={{ width: `${kanaProgress.hiragana}%` }}
                />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 text-sm">
              <div className="bg-gray-50 dark:bg-gray-700 rounded p-2">
                <div className="text-xs text-gray-500 dark:text-gray-400">Known</div>
                <div className="font-semibold">{hiraganaStats.knownKana}/{hiraganaStats.totalKana}</div>
              </div>
              <div className="bg-gray-50 dark:bg-gray-700 rounded p-2">
                <div className="text-xs text-gray-500 dark:text-gray-400">Avg Level</div>
                <div className="font-semibold">{hiraganaStats.averageLevel}</div>
              </div>
              <div className="bg-gray-50 dark:bg-gray-700 rounded p-2">
                <div className="text-xs text-gray-500 dark:text-gray-400">Tokens</div>
                <div className="font-semibold">{hiraganaStats.totalTokens}</div>
              </div>
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <span className="japanese text-2xl">ア</span>
                Katakana
              </h3>
              <Link 
                href="/kana/katakana"
                className="text-zen-blue hover:text-blue-600 text-sm font-medium"
              >
                Practice →
              </Link>
            </div>
            <div className="mb-3">
              <div className="flex justify-between text-sm mb-1">
                <span>Progress</span>
                <span className="font-semibold">{kanaProgress.katakana}%</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                <div 
                  className="bg-gradient-to-r from-zen-blue to-blue-400 h-3 rounded-full transition-all duration-500"
                  style={{ width: `${kanaProgress.katakana}%` }}
                />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 text-sm">
              <div className="bg-gray-50 dark:bg-gray-700 rounded p-2">
                <div className="text-xs text-gray-500 dark:text-gray-400">Known</div>
                <div className="font-semibold">{katakanaStats.knownKana}/{katakanaStats.totalKana}</div>
              </div>
              <div className="bg-gray-50 dark:bg-gray-700 rounded p-2">
                <div className="text-xs text-gray-500 dark:text-gray-400">Avg Level</div>
                <div className="font-semibold">{katakanaStats.averageLevel}</div>
              </div>
              <div className="bg-gray-50 dark:bg-gray-700 rounded p-2">
                <div className="text-xs text-gray-500 dark:text-gray-400">Tokens</div>
                <div className="font-semibold">{katakanaStats.totalTokens}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Vocabulary Progress */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 mb-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <span className="japanese text-3xl">言葉</span>
            Vocabulary
          </h2>
          <Link 
            href="/vocabulary"
            className="text-cherry-pink hover:text-pink-600 text-sm font-medium"
          >
            Practice →
          </Link>
        </div>
        
        <div className="mb-6">
          <div className="flex justify-between text-sm mb-2">
            <span>Overall Progress</span>
            <span className="font-semibold">{vocabProgress}%</span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
            <div 
              className="bg-gradient-to-r from-cherry-pink to-zen-blue h-3 rounded-full transition-all duration-500"
              style={{ width: `${vocabProgress}%` }}
            />
          </div>
        </div>

        <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-3">
          {Object.entries(moduleProgress).map(([moduleName, stats]: [string, any]) => (
            <div key={moduleName} className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3">
              <div className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-2 truncate">
                {moduleName}
              </div>
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs">{stats.knownWords}/{stats.totalWords}</span>
                <span className="text-xs font-semibold">{stats.percentage}%</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-1.5">
                <div 
                  className="bg-cherry-pink h-1.5 rounded-full transition-all duration-500"
                  style={{ width: `${stats.percentage}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Sentence Progress */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <span className="japanese text-3xl">文</span>
            Sentences
          </h2>
          <Link 
            href="/sentences"
            className="text-zen-blue hover:text-blue-600 text-sm font-medium"
          >
            Practice →
          </Link>
        </div>
        
        <div className="mb-4">
          <div className="flex justify-between text-sm mb-2">
            <span>Progress</span>
            <span className="font-semibold">{sentenceStats.progressPercent}%</span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
            <div 
              className="bg-gradient-to-r from-zen-blue to-blue-400 h-3 rounded-full transition-all duration-500"
              style={{ width: `${sentenceStats.progressPercent}%` }}
            />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 text-sm">
          <div className="bg-gray-50 dark:bg-gray-700 rounded p-3">
            <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Patterns Known</div>
            <div className="font-semibold">{sentenceStats.knownSentences}/{sentenceStats.totalSentences}</div>
          </div>
          <div className="bg-gray-50 dark:bg-gray-700 rounded p-3">
            <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Avg Level</div>
            <div className="font-semibold">{sentenceStats.averageLevel}</div>
          </div>
          <div className="bg-gray-50 dark:bg-gray-700 rounded p-3">
            <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Tokens</div>
            <div className="font-semibold">{sentenceStats.totalTokens}</div>
          </div>
        </div>
      </div>
    </div>
  )
}
