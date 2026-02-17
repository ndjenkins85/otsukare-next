'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'

export default function Header() {
  const [darkMode, setDarkMode] = useState(true)

  useEffect(() => {
    const isDark = localStorage.getItem('darkMode') !== 'false'
    setDarkMode(isDark)
    document.documentElement.classList.toggle('dark', isDark)
  }, [])

  const toggleDarkMode = () => {
    const newMode = !darkMode
    setDarkMode(newMode)
    localStorage.setItem('darkMode', String(newMode))
    document.documentElement.classList.toggle('dark', newMode)
  }

  return (
    <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-50 backdrop-blur-sm bg-opacity-90 dark:bg-opacity-90">
      <nav className="container mx-auto px-4 py-4 flex items-center justify-between max-w-6xl">
        <Link href="/" className="flex items-center gap-2 group">
          <span className="text-2xl japanese font-bold bg-gradient-to-r from-cherry-pink to-zen-blue bg-clip-text text-transparent group-hover:scale-110 transition-transform">
            お疲れ様
          </span>
          <span className="hidden sm:inline text-lg font-semibold text-gray-700 dark:text-gray-300">
            Otsukare
          </span>
        </Link>

        <div className="flex items-center gap-4 md:gap-6">
          <Link 
            href="/kana/hiragana" 
            className="text-gray-600 dark:text-gray-300 hover:text-cherry-pink dark:hover:text-cherry-pink transition-colors font-medium text-sm md:text-base"
          >
            Hiragana
          </Link>
          <Link 
            href="/kana/katakana" 
            className="text-gray-600 dark:text-gray-300 hover:text-zen-blue dark:hover:text-zen-blue transition-colors font-medium text-sm md:text-base"
          >
            Katakana
          </Link>
          <Link 
            href="/vocabulary" 
            className="text-gray-600 dark:text-gray-300 hover:text-cherry-pink dark:hover:text-cherry-pink transition-colors font-medium text-sm md:text-base"
          >
            Vocabulary
          </Link>
          <Link 
            href="/sentences" 
            className="text-gray-600 dark:text-gray-300 hover:text-zen-blue dark:hover:text-zen-blue transition-colors font-medium text-sm md:text-base"
          >
            Sentences
          </Link>
          <Link 
            href="/progress" 
            className="text-gray-600 dark:text-gray-300 hover:text-purple-500 dark:hover:text-purple-400 transition-colors font-medium text-sm md:text-base"
          >
            Progress
          </Link>
          
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
            aria-label="Toggle dark mode"
          >
            {darkMode ? (
              <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
              </svg>
            ) : (
              <svg className="w-5 h-5 text-gray-700" fill="currentColor" viewBox="0 0 20 20">
                <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
              </svg>
            )}
          </button>
        </div>
      </nav>
    </header>
  )
}
