import { getDictionary, type Locale } from '@/lib/i18n'
import { WordDashGame } from '@/components/games/word-dash/WordDashGame'
import { GameLayout } from '@/components/games/shared/GameLayout'

export default async function WordDashPage({
  params,
}: {
  params: Promise<{ lang: Locale }>
}) {
  const { lang } = await params
  const dict = await getDictionary(lang)

  return (
    <GameLayout
      title={dict.games.list.wordDash.title}
      subtitle={dict.games.list.wordDash.desc}
    >
      <WordDashGame />
    </GameLayout>
  )
}

