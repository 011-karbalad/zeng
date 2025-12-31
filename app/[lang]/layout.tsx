import type React from "react"
import type { Metadata } from "next"
import "../globals.css"
import { locales, type Locale } from "@/lib/i18n"

export async function generateStaticParams() {
  return locales.map((locale) => ({ lang: locale }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: Locale }>
}): Promise<Metadata> {
  const { lang } = await params

  return {
    title: lang === "fa" ? "انگلیس زنیکس - آخرین ایستگاه، قبل از پرواز" : "EnglishZenix - Last Station, Before Flight",
    description:
      lang === "fa"
        ? "آموزش زبان انگلیسی با بازی‌های تعاملی و متدهای نوین. انگلیش زنیکس بهترین مرکز آموزش زبان در ارومیه"
        : "Learn English with interactive games and modern methods. EnglishZenix - The best English language academy in Urmia",
    generator: "faraz",
    icons: {
      icon: [
        {
          url: "/icon-light-32x32.png",
          media: "(prefers-color-scheme: light)",
        },
        {
          url: "/icon-dark-32x32.png",
          media: "(prefers-color-scheme: dark)",
        },
        {
          url: "/icon.jpg",
          type: "image/jpg",
        },
      ],
      apple: "/apple-icon.png",
    },
  }
}

export default async function LangLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode
  params: Promise<{ lang: Locale }>
}>) {
  const { lang } = await params
  const dir = lang === "fa" ? "rtl" : "ltr"

  return <div dir={dir} lang={lang}>{children}</div>
}
