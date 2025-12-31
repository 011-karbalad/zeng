"use client"

import React, { Suspense } from "react"
import {
  LayoutDashboard,
  BookOpen,
  Trophy,
  User,
  Settings,
  LogOut,
  Menu,
  X,
  Bell,
  Search,
  GraduationCap,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import type { Locale } from "@/lib/i18n-config"
import { LanguageSwitcher } from "./language-switcher"
import Link from "next/link"

interface AppShellProps {
  children: React.ReactNode
  lang: Locale
  dict: any
}

export function AppShell({ children, lang, dict }: AppShellProps) {
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false)
  const isRTL = lang === "fa"

  const menuItems = [
    { icon: LayoutDashboard, label: dict.nav.dashboard, href: `/${lang}/dashboard` },
    { icon: BookOpen, label: dict.nav.courses, href: `/${lang}/courses` },
    { icon: Trophy, label: dict.nav.achievements, href: `/${lang}/achievements` },
    { icon: User, label: dict.nav.profile, href: `/${lang}/profile` },
  ]

  return (
    <div className="flex min-h-screen bg-background text-foreground antialiased font-sans" dir={isRTL ? "rtl" : "ltr"}>
      {/* Sidebar - Desktop */}
      <aside className="hidden lg:flex flex-col w-72 border-e border-border bg-background sticky top-0 h-screen overflow-y-auto">
        <div className="p-8 flex items-center gap-3">
          <div className="bg-primary p-1.5 rounded-xl shadow-soft">
            <GraduationCap className="h-6 w-6 text-primary-foreground" />
          </div>
          <span className="text-xl font-black tracking-tight uppercase">Zenix</span>
        </div>

        <nav className="flex-1 px-4 py-4 space-y-1">
          {menuItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-muted-foreground hover:bg-secondary hover:text-foreground transition-smooth group"
            >
              <item.icon className="h-5 w-5 transition-smooth group-hover:text-primary" />
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-border space-y-1">
          <Link
            href={`/${lang}/settings`}
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-muted-foreground hover:bg-secondary hover:text-foreground transition-smooth"
          >
            <Settings className="h-5 w-5" />
            {dict.nav.settings}
          </Link>
          <button className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-destructive hover:bg-destructive/10 transition-smooth w-full text-start">
            <LogOut className="h-5 w-5" />
            {dict.nav.logout}
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="h-16 border-b border-border bg-background/80 backdrop-blur-md sticky top-0 z-40 px-6 sm:px-10 flex items-center justify-between">
          <div className="flex items-center gap-4 flex-1">
            <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setIsSidebarOpen(true)}>
              <Menu className="h-5 w-5" />
            </Button>

            <div className="relative max-w-md w-full hidden sm:block">
              <Search className="absolute start-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder={dict.common?.search || "Search..."}
                className="h-9 rounded-lg bg-muted/40 border-transparent focus:bg-background transition-smooth ps-10 font-bold text-sm"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-6">
            <Suspense fallback={<div className="h-9 w-20 bg-muted animate-pulse rounded-full" />}>
              <LanguageSwitcher currentLocale={lang} />
            </Suspense>

            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5" />
              <span className="absolute top-2 right-2 h-2 w-2 bg-primary rounded-full ring-2 ring-background" />
            </Button>

            <div className="h-8 w-8 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center font-bold text-xs text-primary">
              JS
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-6 sm:p-10 max-w-6xl mx-auto w-full">{children}</main>
      </div>

      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 lg:hidden transition-smooth"
            onClick={() => setIsSidebarOpen(false)}
          />
          <aside className="fixed inset-y-0 start-0 w-72 bg-background z-50 lg:hidden flex flex-col animate-in slide-in-from-start duration-300">
            <div className="p-8 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="bg-primary p-1.5 rounded-xl shadow-soft">
                  <GraduationCap className="h-6 w-6 text-primary-foreground" />
                </div>
                <span className="text-xl font-black tracking-tight uppercase">Zenix</span>
              </div>
              <Button variant="ghost" size="icon" onClick={() => setIsSidebarOpen(false)}>
                <X className="h-5 w-5" />
              </Button>
            </div>

            <nav className="flex-1 px-4 py-4 space-y-1">
              {menuItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsSidebarOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-muted-foreground hover:bg-secondary hover:text-foreground transition-smooth"
                >
                  <item.icon className="h-5 w-5" />
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="p-4 border-t border-border space-y-1">
              <Link
                href={`/${lang}/settings`}
                onClick={() => setIsSidebarOpen(false)}
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-muted-foreground hover:bg-secondary hover:text-foreground transition-smooth"
              >
                <Settings className="h-5 w-5" />
                تنظیمات
              </Link>
              <button className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-destructive hover:bg-destructive/10 transition-smooth w-full text-start">
                <LogOut className="h-5 w-5" />
                خروج
              </button>
            </div>
          </aside>
        </>
      )}
    </div>
  )
}
