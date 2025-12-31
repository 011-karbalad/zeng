import { getDictionary, type Locale } from '@/lib/i18n'
import { MatchWordsGame } from '@/components/games/match-words/MatchWordsGame'
import { GameLayout } from '@/components/games/shared/GameLayout'

export default async function MatchWordsPage({
  params,
}: {
  params: Promise<{ lang: Locale }>
}) {
  const { lang } = await params
  const dict = await getDictionary(lang)

  return (
    <GameLayout
      title="Match the Words"
      subtitle="Match English words with their correct translations"
    >
      <MatchWordsGame />
    </GameLayout>
  )
}

