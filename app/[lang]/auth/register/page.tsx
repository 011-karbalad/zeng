import { getDictionary, type Locale } from "@/lib/i18n"
import RegisterPageClient from "./page-client"

export default async function RegisterPage({
  params,
}: {
  params: { lang: Locale }
}) {
  const { lang } = await params
  const dict = await getDictionary(lang)
  return <RegisterPageClient lang={lang} dict={dict} />
}

