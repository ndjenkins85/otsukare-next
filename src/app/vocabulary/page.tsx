'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { getAllModules, getModuleProgress } from '@/lib/vocabSrs'

export default function VocabularyPage() {
  const [modules, setModules] = useState<string[]>([])
  const [moduleStats, setModuleStats] = useState<{ [key: string]: any }>({})

  useEffect(() => {
    const allModules = getAllModules()
    setModules(allModules)
    
    const stats: { [key: string]: any } = {}
    allModules.forEach(moduleName => {
      stats[moduleName] = getModuleProgress(moduleName)
    })
    setModuleStats(stats)
  }, [])

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <div className="text-center mb-12 animate-fadeIn">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-cherry-pink to-zen-blue bg-clip-text text-transparent">
          Vocabulary Practice
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
          Choose a module to study vocabulary with spaced repetition
        </p>
        
        <Link 
          href="/vocabulary/all"
          className="inline-block bg-gradient-to-r from-cherry-pink to-zen-blue hover:from-pink-600 hover:to-blue-600 text-white font-semibold px-8 py-3 rounded-lg transition-all transform hover:scale-105 mb-8"
        >
          Practice All Vocabulary
        </Link>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {modules.map((moduleName) => {
          const stats = moduleStats[moduleName] || { knownWords: 0, totalWords: 0, percentage: 0 }
          
          return (
            <Link
              key={moduleName}
              href={`/vocabulary/${encodeURIComponent(moduleName)}`}
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all transform hover:scale-105 group"
            >
              <h3 className="text-xl font-semibold mb-3 group-hover:text-cherry-pink transition-colors">
                {moduleName}
              </h3>
              
              <div className="mb-4">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-600 dark:text-gray-400">Progress</span>
                  <span className="font-semibold">{stats.percentage}%</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-cherry-pink to-zen-blue h-2 rounded-full transition-all duration-500"
                    style={{ width: `${stats.percentage}%` }}
                  />
                </div>
              </div>
              
              <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
                <span>{stats.knownWords} / {stats.totalWords} words</span>
                {stats.averageLevel > 0 && (
                  <span className="text-zen-blue dark:text-zen-blue">Lvl {stats.averageLevel}</span>
                )}
              </div>
            </Link>
          )
        })}
      </div>

      {modules.length === 0 && (
        <div className="text-center text-gray-500 dark:text-gray-400 py-12">
          <p className="text-lg">No modules available</p>
        </div>
      )}
    </div>
  )
}
