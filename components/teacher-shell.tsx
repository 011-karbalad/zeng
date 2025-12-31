import Link from "next/link"
import { BookOpen, Users, User } from "lucide-react"
import type { Locale } from "@/lib/i18n"

const menu = [
  { href: "dashboard", label: "داشبورد", icon: BookOpen },
  { href: "courses", label: "کلاس ها", icon: BookOpen },
  { href: "students", label: "زبان اموز ها", icon: Users },
  { href: "profile", label: "پروفایل", icon: User },
]

export function TeacherShell({
  children,
  lang,
  dict,
}: {
  children: React.ReactNode
  lang: Locale
  dict: any
}) {
  return (
    <div className="flex min-h-screen">
      <aside className="w-64 border-r bg-background p-4">
        <div className="mb-6 text-lg font-semibold">کنترل سنتر مدرس</div>

        <nav className="space-y-1">
          {menu.map((item) => (
            <Link
              key={item.href}
              href={`/${lang}/teacher/${item.href}`}
              className="flex items-center gap-2 rounded-md px-3 py-2 text-sm hover:bg-muted"
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>

      <main className="flex-1 p-6">{children}</main>
    </div>
  )
}
