import type { Locale } from "@/lib/i18n"
import { getDictionary } from "@/lib/i18n"
import LevelTestPage from "./page-client"

export default async function LevelTestPageWrapper({
  params,
}: {
  params: Promise<{ lang: Locale }>
}) {
  const { lang } = await params
  const dict = await getDictionary(lang)
  return <LevelTestPage lang={lang} dict={dict} />
}

