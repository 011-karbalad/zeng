import Link from 'next/link'
import { getDictionary, type Locale } from '@/lib/i18n'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Gamepad2, Zap, BookOpen, Link2 } from 'lucide-react'
import { getAllGameProgress } from '@/lib/games/storage'
import { GAME_IDS } from '@/lib/games/constants'

export default async function GamesPage({
  params,
}: {
  params: Promise<{ lang: Locale }>
}) {
  const { lang } = await params
  const dict = await getDictionary(lang)
  const isRTL = lang === 'fa'

  // Note: getAllGameProgress requires client-side, so we'll show static info here
  // Progress can be loaded client-side if needed

  const games = [
    {
      id: GAME_IDS.WORD_DASH,
      title: dict.games.list.wordDash.title,
      description: dict.games.list.wordDash.desc,
      icon: Zap,
      href: `/${lang}/games/word-dash`,
      color: 'bg-[#00C853]',
    },
    {
      id: GAME_IDS.GRAMMAR_QUEST,
      title: dict.games.list.grammarQuest.title,
      description: dict.games.list.grammarQuest.desc,
      icon: BookOpen,
      href: `/${lang}/games/grammar-quest`,
      color: 'bg-blue-500',
    },
    {
      id: GAME_IDS.MATCH_WORDS,
      title: dict.games.list.matchWords.title,
      description: dict.games.list.matchWords.desc,
      icon: Link2,
      href: `/${lang}/games/match-words`,
      color: 'bg-purple-500',
    },
  ]

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container mx-auto px-6 py-16 max-w-6xl">
        <header className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#00C853] text-white text-xs font-black uppercase tracking-widest mb-4">
            {dict.games.badge}
          </div>
          <h1 className="text-5xl md:text-7xl font-black italic uppercase tracking-tighter mb-4">
            {dict.games.title}{' '}
            <span className="text-[#00C853]">{dict.games.titleHighlight}</span>
          </h1>
          <p className="text-xl text-white/60 font-medium max-w-2xl mx-auto">
            {dict.games.description}
          </p>
        </header>

        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {games.map((game) => {
            const Icon = game.icon
            return (
              <Card
                key={game.id}
                className="bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300 hover:scale-[1.02]"
              >
                <div className="p-8 space-y-6">
                  <div
                    className={`${game.color} w-16 h-16 rounded-2xl flex items-center justify-center`}
                  >
                    <Icon className="w-8 h-8 text-white" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-2xl font-black">{game.title}</h3>
                    <p className="text-white/60 font-medium">{game.description}</p>
                  </div>

                  <Link href={game.href}>
                    <Button
                      className="w-full bg-[#00C853] hover:bg-[#00C853]/80 text-white font-bold py-6"
                    >
                      {dict.games.startChallenge}
                      <Gamepad2 className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </div>
  )
}

