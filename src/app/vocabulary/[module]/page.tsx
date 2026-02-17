import Link from 'next/link'
import VocabularyExercise from '@/components/VocabularyExercise'
import vocabularyData from '@/data/vocabulary.json'

export function generateStaticParams() {
  const modules = Object.keys(vocabularyData.modules)
  return [
    { module: 'all' },
    ...modules.map((moduleName) => ({ module: encodeURIComponent(moduleName) }))
  ]
}

export default async function VocabularyModulePage({ 
  params 
}: { 
  params: Promise<{ module: string }> 
}) {
  const { module } = await params
  const decodedModule = decodeURIComponent(module)
  
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="mb-8">
        <Link 
          href="/vocabulary"
          className="inline-flex items-center text-zen-blue hover:text-blue-600 transition-colors mb-4"
        >
          <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
          </svg>
          Back to Modules
        </Link>
        
        <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-cherry-pink to-zen-blue bg-clip-text text-transparent">
          {decodedModule === 'all' ? 'All Vocabulary' : decodedModule}
        </h1>
      </div>

      <VocabularyExercise moduleFilter={decodedModule} />
    </div>
  )
}
