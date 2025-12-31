import { getDictionary, type Locale } from "@/lib/i18n"
import AuthPageClient from "./page-client"

export default async function AuthPage({
  params,
}: {
  params: { lang: Locale }
}) {
  const { lang } = await params
  const dict = await getDictionary(lang)
  return <AuthPageClient lang={lang} dict={dict} />
}
