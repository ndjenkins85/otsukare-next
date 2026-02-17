'use client'

import Link from 'next/link'
import SentenceExercise from '@/components/SentenceExercise'

export default function SentencesPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="text-center mb-12 animate-fadeIn">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-cherry-pink to-zen-blue bg-clip-text text-transparent">
          Sentence Practice
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 mb-2">
          Practice Japanese sentence patterns with dynamic vocabulary
        </p>
        <Link 
          href="/"
          className="inline-flex items-center text-zen-blue hover:text-blue-600 transition-colors text-sm"
        >
          <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
          </svg>
          Back to Home
        </Link>
      </div>

      <SentenceExercise />
    </div>
  )
}
