import KanaExercise from '@/components/KanaExercise'

export function generateStaticParams() {
  return [
    { type: 'hiragana' },
    { type: 'katakana' },
  ]
}

export default async function KanaPage({ params }: { params: Promise<{ type: string }> }) {
  const { type } = await params
  return <KanaExercise type={type as 'hiragana' | 'katakana'} />
}
