'use client'

import { ReactNode } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { X } from 'lucide-react'

interface GameLayoutProps {
  children: ReactNode
  title: string
  subtitle?: string
}

export function GameLayout({ children, title, subtitle }: GameLayoutProps) {
  const router = useRouter()

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <div className="container mx-auto px-6 py-8 max-w-4xl">
        <header className="mb-8 flex justify-between items-start">
          <div>
            <h1 className="text-4xl md:text-5xl font-black mb-2 tracking-tighter">
              {title}
            </h1>
            {subtitle && (
              <p className="text-lg text-white/60 font-medium">{subtitle}</p>
            )}
          </div>
          <Button
            onClick={() => router.back()}
            variant="ghost"
            size="icon"
            className="text-white/60 hover:text-white hover:bg-white/10"
          >
            <X className="h-5 w-5" />
          </Button>
        </header>
        <main className="transition-all duration-300">{children}</main>
      </div>
    </div>
  )
}

