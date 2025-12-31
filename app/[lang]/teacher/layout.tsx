import { TeacherShell } from "@/components/teacher-shell"
import { getDictionary, type Locale } from "@/lib/i18n"

export default async function TeacherLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ lang: Locale }>
}) {
  const { lang } = await params
  const dict = await getDictionary(lang)

  return (
    <TeacherShell lang={lang} dict={dict}>
      {children}
    </TeacherShell>
  )
}
