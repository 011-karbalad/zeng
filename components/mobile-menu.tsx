'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Menu, X } from 'lucide-react'
import Link from 'next/link'
import type { Locale } from '@/lib/i18n-config'
import { createPortal } from 'react-dom'
import { LanguageSwitcher } from './language-switcher'

type Dictionary = Awaited<
  ReturnType<typeof import('@/lib/i18n').getDictionary>
>

export function MobileMenuButton({
  dict,
  lang,
}: {
  dict: Dictionary
  lang: Locale
}) {
  const [open, setOpen] = useState(false)
  const isRTL = lang === 'fa'

  return (
    <>
      {/* Burger Button */}
      <Button
        variant="ghost"
        size="icon"
        className="lg:hidden h-9 w-9"
        onClick={() => setOpen(true)}
      >
        <Menu className="h-5 w-5" />
      </Button>

      {/* Menu Panel */}
     {open &&
        createPortal(
          <div
            className={`fixed inset-y-0 ${
              isRTL ? 'right-0' : 'left-0'
            } z-[99999] w-72 bg-background shadow-xl flex flex-col lg:hidden`}
            dir={isRTL ? 'rtl' : 'ltr'}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-border">
              <span className="text-lg font-black">
                {isRTL ? 'منو' : 'Menu'}
              </span>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setOpen(false)}
              >
                <X className="h-5 w-5" />
              </Button>
            </div>

            {/* Nav */}
            <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
              <NavItem href="#" onClick={() => setOpen(false)}>
                {dict.nav.home}
              </NavItem>

              <NavItem href="#courses" onClick={() => setOpen(false)}>
                {dict.nav.courses || 'Courses'}
              </NavItem>

              <NavItem href="#games" onClick={() => setOpen(false)}>
                {dict.nav.games}
              </NavItem>

              <NavItem href="#catalog" onClick={() => setOpen(false)}>
                {dict.nav.catalog ?? 'Catalog'}
              </NavItem>

              <div className="pt-4 mt-4 border-t border-border space-y-1">
                <NavItem
                  href={`/${lang}/auth`}
                  onClick={() => setOpen(false)}
                >
                  {dict.nav.login}
                </NavItem>

                <Link
                  href={`/${lang}/level-test`}
                  onClick={() => setOpen(false)}
                  className="block mt-2 px-4 py-3 rounded-xl text-sm font-bold bg-foreground text-background text-center"
                >
                  {dict.nav.levelTest}
                </Link>
              </div>
            </nav>
          </div>,
          document.body
        )}
    </>
  )
}

/* Reusable nav item */
function NavItem({
  href,
  onClick,
  children,
}: {
  href: string
  onClick?: () => void
  children: React.ReactNode
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="block px-4 py-3 rounded-xl text-sm font-medium text-muted-foreground hover:bg-secondary hover:text-foreground transition"
    >
      {children}
    </Link>
  )
}