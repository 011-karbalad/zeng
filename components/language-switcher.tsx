"use client"

import { usePathname, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { i18n, type Locale } from "@/lib/i18n-config"
import { Globe } from "lucide-react"

export function LanguageSwitcher({ currentLocale }: { currentLocale: Locale }) {
  const pathname = usePathname()
  const router = useRouter()

  const switchLocale = (newLocale: Locale) => {
    if (!pathname) return

    const segments = pathname.split("/")
    segments[1] = newLocale

    const newPath = segments.join("/")

    // Set cookie for locale preference
    document.cookie = `NEXT_LOCALE=${newLocale};path=/;max-age=31536000`

    router.push(newPath)
  }

  return (
    <div className="flex items-center gap-2 border border-border rounded-full p-1 bg-background/50 backdrop-blur-sm">
      {i18n.locales.map((locale) => (
        <Button
          key={locale}
          variant="ghost"
          size="sm"
          onClick={() => switchLocale(locale)}
          className={`rounded-full px-4 h-9 font-black text-sm transition-all ${
            currentLocale === locale
              ? "bg-[#00C853] text-white hover:bg-[#00b24a] hover:text-white shadow-lg shadow-[#00C853]/20"
              : "hover:bg-muted text-muted-foreground"
          }`}
        >
          {locale === "fa" ? "فارسی" : "EN"}
        </Button>
      ))}
      <div className="flex items-center justify-center h-9 w-9">
        <Globe className="h-4 w-4 text-muted-foreground" />
      </div>
    </div>
  )
}
