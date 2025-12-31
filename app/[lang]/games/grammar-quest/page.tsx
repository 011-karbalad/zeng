import { getDictionary, type Locale } from '@/lib/i18n'
import { GrammarQuestGame } from '@/components/games/grammar-quest/GrammarQuestGame'
import { GameLayout } from '@/components/games/shared/GameLayout'

export default async function GrammarQuestPage({
  params,
}: {
  params: Promise<{ lang: Locale }>
}) {
  const { lang } = await params
  const dict = await getDictionary(lang)

  return (
    <GameLayout
      title={dict.games.list.grammarQuest.title}
      subtitle={dict.games.list.grammarQuest.desc}
    >
      <GrammarQuestGame />
    </GameLayout>
  )
}

