'use client'

import { useState, useEffect } from 'react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import {
  GraduationCap,
  Gamepad2,
  BookOpen,
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  Menu,
  FileText,
  ShieldCheck,
  Scale,
  Sparkles,
  MessageSquare,
  UserCheck,
  Headset,
  LayoutDashboard,
  Trophy,
  Target,
  Clock,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import type { Locale } from "@/lib/i18n-config"
import { LanguageSwitcher } from "./language-switcher"
import { MobileMenuButton } from "./mobile-menu"
import { Suspense } from "react"

type Dictionary = Awaited<ReturnType<typeof import("@/lib/i18n").getDictionary>>

// Simple Course Carousel Component - No hydration issues
function SimpleCourseCarousel({ 
  title, 
  items 
}: { 
  title: string
  items: Array<{ name: string; price: string; image: string }>
}) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isMounted, setIsMounted] = useState(false)
  const [itemsPerView, setItemsPerView] = useState(4)

  useEffect(() => {
    setIsMounted(true)
    const getItemsPerView = () => {
      const width = window.innerWidth
      if (width < 640) return 1
      if (width < 1024) return 2
      return 4
    }
    setItemsPerView(getItemsPerView())
    const handleResize = () => setItemsPerView(getItemsPerView())
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  if (!isMounted || !items || items.length === 0) {
    return null
  }

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1))
  }

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === items.length - 1 ? 0 : prev + 1))
  }

  const visibleItems = []
  for (let i = 0; i < itemsPerView; i++) {
    const index = (currentIndex + i) % items.length
    visibleItems.push(items[index])
  }

  return (
    <div className="mt-24 w-full space-y-6">
      {title && (
        <h2 className="text-2xl font-black tracking-tight text-foreground">
          {title}
        </h2>
      )}

      <div className="relative group">
        <button
          onClick={goToPrevious}
          className="absolute left-2 top-1/2 -translate-y-1/2 z-10 h-10 w-10 rounded-full bg-background/80 backdrop-blur-sm border shadow-lg hover:bg-background transition-all opacity-0 group-hover:opacity-100 md:opacity-100 flex items-center justify-center"
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <button
          onClick={goToNext}
          className="absolute right-2 top-1/2 -translate-y-1/2 z-10 h-10 w-10 rounded-full bg-background/80 backdrop-blur-sm border shadow-lg hover:bg-background transition-all opacity-0 group-hover:opacity-100 md:opacity-100 flex items-center justify-center"
          aria-label="Next slide"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        <div className="overflow-hidden">
          <div className="flex gap-4 transition-transform duration-300 ease-in-out">
            {visibleItems.map((item, idx) => (
              <div
                key={`${item.name}-${idx}`}
                className="flex-shrink-0 w-full sm:w-1/2 lg:w-1/4 px-2"
              >
                <div className="glass-card rounded-xl overflow-hidden border border-border shadow-sm hover:shadow-md transition-shadow">
                  <div className="relative w-full aspect-video bg-muted overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement
                        target.src = `https://via.placeholder.com/800x600/cccccc/666666?text=${encodeURIComponent(item.name)}`
                      }}
                    />
                  </div>
                  <div className="p-4 space-y-2">
                    <h3 className="font-bold text-lg text-foreground line-clamp-2">
                      {item.name}
                    </h3>
                    <p className="text-primary font-black text-xl">
                      {item.price} تومان
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {items.length > itemsPerView && (
          <div className="flex justify-center gap-2 mt-4">
            {items.map((_, index) => {
              const isActive = index === currentIndex
              return (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`h-2 rounded-full transition-all ${
                    isActive
                      ? "w-8 bg-primary"
                      : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

export function LandingPage({ dict, lang }: { dict: Dictionary; lang: Locale }) {
  const isRTL = lang === "fa"
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  // Listen for menu state changes
  useEffect(() => {
    const handleMenuStateChange = (e: CustomEvent) => {
      setIsMenuOpen(e.detail.isOpen)
    }
    window.addEventListener('menuStateChange' as any, handleMenuStateChange)
    return () => {
      window.removeEventListener('menuStateChange' as any, handleMenuStateChange)
    }
  }, [])

  return (
    <div className={`flex flex-col min-h-screen bg-background text-foreground antialiased font-sans ${isMenuOpen ? 'overflow-hidden' : ''}`}>
      <header className={`sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-md transition-all duration-300 ${isMenuOpen ? 'blur-sm' : ''}`}>
        <div className="container-balanced flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-primary p-1.5 rounded-xl shadow-soft">
              <GraduationCap className="h-6 w-6 text-primary-foreground" />
            </div>
            <div className="flex flex-col -space-y-1">
              <span className="text-xl font-black tracking-tight uppercase">Zenix</span>
              <span className="text-[9px] font-bold text-primary tracking-widest uppercase">English Academy</span>
            </div>
          </div>

          <nav className="hidden lg:flex gap-8 text-sm font-semibold text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-smooth">
              {dict.nav.home}
            </a>
            <a href="#courses" className="hover:text-foreground transition-smooth">
              {dict.nav.courses || "Courses"}
            </a>
            <a href="#games" className="hover:text-foreground transition-smooth">
              {dict.nav.games}
            </a>
            <a href="#catalog" className="hover:text-foreground transition-smooth">
              {dict.nav.catalog}
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <Suspense fallback={<div className="h-9 w-20 bg-muted animate-pulse rounded-full" />}>
              <LanguageSwitcher currentLocale={lang} />
            </Suspense>
            <Link href={`/${lang}/auth`}>
              <Button variant="ghost" className="font-semibold text-sm hidden sm:flex h-9 rounded-lg">
                {dict.nav.login}
              </Button>
            </Link>
            <Link href={`/${lang}/level-test`}>
              <Button className="rounded-lg px-6 bg-foreground text-background hover:bg-foreground/90 font-semibold text-sm h-9 shadow-soft transition-smooth">
                {dict.nav.levelTest}
              </Button>
            </Link>
            <MobileMenuButton dict={dict} lang={lang} />
          </div>
        </div>
      </header>

      <main className={`flex-1 transition-all duration-300 ${isMenuOpen ? 'blur-md pointer-events-none' : ''}`}>
        <section className="relative pt-20 lg:pt-32 pb-24 overflow-hidden">
          <div className="container-balanced grid lg:grid-cols-2 gap-20 items-center">
            <div className={`space-y-8 text-center ${isRTL ? "lg:text-right" : "lg:text-left"} relative z-10`}>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary text-secondary-foreground text-xs font-bold border border-border">
                <LayoutDashboard className="h-3.5 w-3.5" />
                {dict.hero.badge}
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-6xl font-black leading-[1.15] tracking-tight text-balance">
                {dict.hero.title1} <br />
                <span className="text-primary italic"> {dict.hero.title2} </span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-xl mx-auto lg:mx-0 font-medium text-pretty">
                {dict.hero.experience}
              </p>
              <div
                className={`flex flex-col sm:flex-row gap-4 ${isRTL ? "justify-center lg:justify-start" : "justify-center lg:justify-start"} pt-2`}
              >
                <Link href={`/${lang}/auth`}>
  <Button
    size="lg"
    className="rounded-xl h-14 px-8 text-base bg-primary hover:bg-primary/90 text-primary-foreground font-bold shadow-elevated transition-smooth"
  >
    {dict.hero.startNow}
  </Button>
</Link>

     <Link href={`/${lang}/auth`}>

   <Button
                  size="lg"
                  variant="secondary"
                  className="rounded-xl h-14 px-8 text-base font-bold transition-smooth"
                >
                  {dict.hero.viewDemo}
                </Button>

    </Link>
             
              </div>
            </div>

            <div className="relative">
              <div className="relative glass-card rounded-3xl p-6 shadow-elevated border border-border overflow-hidden">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-muted animate-pulse" />
                    <div>
                      <div className="h-3 w-24 bg-muted rounded animate-pulse mb-2" />
                      <div className="h-2 w-16 bg-muted/60 rounded animate-pulse" />
                    </div>
                  </div>
                  <Trophy className="h-6 w-6 text-primary" />
                </div>

                <div className="space-y-6">
                  <div className="bg-muted/30 p-5 rounded-2xl space-y-3">
                    <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      <span>{dict.hero.currentLevel}</span>
                      <span>65%</span>

                    </div>
                    <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary animate-progress"
                        style={{ "--progress-value": "65%" } as any}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-secondary rounded-2xl border border-border">
                      <Clock className="h-5 w-5 text-primary mb-2" />
                      <div className="text-xl font-black">12.5</div>
                      <div className="text-[10px] font-bold text-muted-foreground uppercase">ساعت مطالعه</div>
                    </div>
                    <div className="p-4 bg-secondary rounded-2xl border border-border">
                      <Target className="h-5 w-5 text-primary mb-2" />
                      <div className="text-xl font-black">450</div>
                      <div className="text-[10px] font-bold text-muted-foreground uppercase">لغت جدید</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating abstract UI elements */}
              <div className="absolute -top-10 -right-10 p-4 glass-card rounded-2xl shadow-soft border border-border animate-bounce-slow hidden sm:block">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  <span className="text-xs font-bold">{dict.hero.classBooked || "Class booked"}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="courses" className="py-24 bg-muted/20 scroll-mt-20">
          <div className="container-balanced">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
              <div className="space-y-2">
                <h2 className="text-3xl font-black tracking-tight">{dict.learningPaths?.title || "Learning Paths"}</h2>
                <p className="text-muted-foreground font-medium">
                  {dict.learningPaths?.description || ""}
                </p>
              </div>
              <Button variant="link" className="font-bold text-primary p-0 h-auto">
                {dict.learningPaths?.viewAll || "View All Paths"}
              </Button>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {(["A1", "A2", "B1", "B2"] as const).map((level) => {
                const levelData = dict.learningPaths?.levels?.[level]
                return (
                  <div key={level} className="glass-card p-6 rounded-3xl transition-smooth hover-lift group cursor-pointer">
                    <div className="h-12 w-12 rounded-2xl bg-secondary flex items-center justify-center text-primary font-black text-xl mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-smooth">
                      {level}
                    </div>
                    <h3 className="text-xl font-black mb-2">
                      {levelData?.title || level} {levelData?.subtitle && <span className="text-sm text-muted-foreground font-normal">({levelData.subtitle})</span>}
                    </h3>
                    <div className="flex items-center gap-4 text-xs font-bold text-muted-foreground uppercase tracking-wider">
                      <span>{levelData?.lessons || `${level} lessons`}</span>
                      <span className="h-1 w-1 bg-muted-foreground rounded-full" />
                      <span>{levelData?.duration || `${level} weeks`}</span>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Games Section */}
        <section id="games" className="py-32 bg-[#0a0a0a] text-white relative overflow-hidden scroll-mt-20">
          <div className="absolute top-0 right-0 w-1/3 h-full bg-[#00C853]/5 blur-[120px] rounded-full" />
          <div className="container-balanced relative z-10">
            <div className={`flex flex-col lg:flex-row justify-between items-end gap-8 mb-20`}>
              <div className={`space-y-4 text-center ${isRTL ? "lg:text-right" : "lg:text-left"}`}>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#00C853] text-white text-[10px] font-black uppercase tracking-widest">
                  {dict.games.badge}
                </div>
                <h2 className="text-5xl lg:text-7xl font-black italic uppercase tracking-tighter">
                  {dict.games.title} <span className="text-[#00C853]">{dict.games.titleHighlight}</span>
                </h2>
                <p className="text-xl text-white/60 font-medium max-w-xl">{dict.games.description}</p>
              </div>
              <Link href={`/${lang}/games`}>
              <Button
                size="lg"
                className="rounded-2xl h-16 px-10 bg-white text-black hover:bg-[#00C853] hover:text-white font-black text-xl transition-all gap-3 shadow-2xl"
              >
                {dict.games.cta}
                <Gamepad2 className="h-6 w-6" />
              </Button>
              </Link>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
              {[
                {
                  title: dict.games.list.wordDash.title,
                  desc: dict.games.list.wordDash.desc,
                  icon: "⚡",
                  color: "from-orange-500/20 to-orange-500/5",
                  border: "border-orange-500/20",
                  href: `/${lang}/games/word-dash`,
                },
                {
                  title: dict.games.list.grammarQuest.title,
                  desc: dict.games.list.grammarQuest.desc,
                  icon: "🛡️",
                  color: "from-blue-500/20 to-blue-500/5",
                  border: "border-blue-500/20",
                  href: `/${lang}/games/grammar-quest`,
                },
                {
                  title: dict.games.list.matchWords.title,
                  desc: dict.games.list.matchWords.desc,
                  icon: "🔗",
                  color: "from-[#00C853]/20 to-[#00C853]/5",
                  border: "border-[#00C853]/20",
                  href: `/${lang}/games/match-words`,
                },
              ].map((game, i) => (
                <Link key={i} href={game.href}>
                <div
                  className={`group relative p-10 rounded-[3rem] border-2 ${game.border} bg-gradient-to-br ${game.color} hover:scale-[1.02] transition-all cursor-pointer overflow-hidden`}
                >
                  <div className="absolute -top-10 -left-10 w-32 h-32 bg-white/5 rounded-full blur-3xl group-hover:bg-[#00C853]/20 transition-colors" />
                  <div
                    className={`text-7xl mb-8 group-hover:scale-110 transition-transform block text-center ${isRTL ? "lg:text-right" : "lg:text-left"}`}
                  >
                    {game.icon}
                  </div>
                  <h3 className="text-3xl font-black mb-4 group-hover:text-[#00C853] transition-colors">
                    {game.title}
                  </h3>
                  <p className="text-white/50 font-medium mb-10 leading-relaxed">{game.desc}</p>
                  <div className="flex items-center gap-2 text-[#00C853] font-black group-hover:gap-4 transition-all">
                    <span>{dict.games.startChallenge}</span>
                    <ArrowIcon className="h-5 w-5" />
                  </div>
                </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Courses Carousel Section - Moved before Catalog */}
        <section className="py-24 bg-white">
          <div className="container-balanced">
            <SimpleCourseCarousel
              title={dict.courses?.carouselTitle || dict.courses?.title || "فهرست آموزش ها"}
              items={[
                { 
                  name: "SLH (ALPHA)", 
                  price: "۱,۱۰۰,۰۰۰", 
                  image: "https://englishzenix.ir/uploads/products/669b43.png?m=thumb&h=130&w=130&q=high" 
                },
                { 
                  name: "SLH (BETA)", 
                  price: "۳,۹۰۰,۰۰۰", 
                  image: "https://englishzenix.ir/uploads/products/80463e.png?m=thumb&h=130&w=130&q=high" 
                },
                { 
                  name: "SLH (TETA)", 
                  price: "۱,۹۰۰,۰۰۰", 
                  image: "https://englishzenix.ir/uploads/products/608dab.png?m=thumb&h=130&w=130&q=high" 
                },
                { 
                  name: "SLH (OMEGA)", 
                  price: "۲,۱۰۰,۰۰۰", 
                  image: "https://englishzenix.ir/uploads/products/6dd835.png?m=thumb&h=130&w=130&q=high" 
                },
                { 
                  name: "آموزش جامع مکالمه محور", 
                  price: "۷,۴۰۰,۰۰۰", 
                  image: "https://englishzenix.ir/uploads/products/aef0a0.jpg?m=thumb&w=1280&h=800&q=high" 
                },
                { 
                  name: "آموزش فوق تخصصی VIP", 
                  price: "۱۲,۸۰۰,۰۰۰", 
                  image: "https://englishzenix.ir/uploads/products/a74ec6.png?m=thumb&h=130&w=130&q=high" 
                },
              ]}
            />
          </div>
        </section>

        {/* Catalog Section */}
        <section id="catalog" className="py-32 bg-white relative scroll-mt-20">
          <div className="container-balanced grid lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-12">
              <div className="space-y-6">
                <h2 className="text-5xl lg:text-7xl font-black leading-tight tracking-tight">
                  {dict.catalog.title1} <br />
                  <span className="text-[#00C853] inline-flex items-center gap-4">
                    {dict.catalog.title2}
                    <Sparkles className="h-10 w-10 animate-pulse" />
                  </span>
                </h2>
                <p className="text-xl text-muted-foreground font-medium leading-relaxed">{dict.catalog.description}</p>
              </div>

              <div className="grid gap-4">
                {[
                  {
                    icon: FileText,
                    title: dict.catalog.items.downloadCatalog.title,
                    desc: dict.catalog.items.downloadCatalog.desc,
                  },
                  {
                    icon: BookOpen,
                    title: dict.catalog.items.freeResources.title,
                    desc: dict.catalog.items.freeResources.desc,
                  },
                  {
                    icon: MessageSquare,
                    title: dict.catalog.items.consultation.title,
                    desc: dict.catalog.items.consultation.desc,
                  },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-6 p-6 rounded-3xl border-2 border-transparent hover:border-[#00C853]/20 hover:bg-[#00C853]/5 transition-all cursor-pointer group"
                  >
                    <div className="h-16 w-16 rounded-2xl bg-[#00C853]/10 flex items-center justify-center text-[#00C853] group-hover:bg-[#00C853] group-hover:text-white transition-all shadow-sm">
                      <item.icon className="h-8 w-8" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-xl font-black mb-1">{item.title}</h4>
                      <p className="text-muted-foreground font-medium text-sm">{item.desc}</p>
                    </div>
                    <div className="h-10 w-10 rounded-full border border-black/5 flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all">
                      <ArrowIcon className="h-5 w-5" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div id="free-learning" className="relative">
              <div className="absolute -inset-6 bg-[#00C853]/10 rounded-[4rem] -rotate-2" />
              <div className="relative bg-[#0a0a0a] rounded-[3.5rem] p-12 sm:p-16 text-white space-y-12 shadow-3xl">
                <div
                  className={`space-y-4 ${isRTL ? "border-r-4" : "border-l-4"} border-[#00C853] ${isRTL ? "pr-6" : "pl-6"}`}
                >
                  <h3 className="text-sm font-black uppercase tracking-[0.2em] text-[#00C853]">
                    {dict.freeLearning.badge}
                  </h3>
                  <h2 className="text-3xl sm:text-4xl font-black">{dict.freeLearning.title}</h2>
                  <p className="text-white/50 font-medium">{dict.freeLearning.description}</p>
                </div>
                <form className="space-y-6">
                  <div className="space-y-4">
                    <div className="relative group">
                      <Input
                        placeholder={dict.freeLearning.form.name}
                        className={`h-16 rounded-2xl bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-[#00C853] focus:ring-1 focus:ring-[#00C853] transition-all ${isRTL ? "pr-12" : "pl-12"} font-bold`}
                      />
                      <UserCheck
                        className={`absolute ${isRTL ? "right-4" : "left-4"} top-1/2 -translate-y-1/2 h-5 w-5 text-white/20 group-focus-within:text-[#00C853] transition-colors`}
                      />
                    </div>
                    <div className="relative group">
                      <Input
                        placeholder={dict.freeLearning.form.phone}
                        className={`h-16 rounded-2xl bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-[#00C853] focus:ring-1 focus:ring-[#00C853] transition-all ${isRTL ? "pr-12" : "pl-12"} font-bold`}
                        dir="ltr"
                      />
                      <Headset
                        className={`absolute ${isRTL ? "right-4" : "left-4"} top-1/2 -translate-y-1/2 h-5 w-5 text-white/20 group-focus-within:text-[#00C853] transition-colors`}
                      />
                    </div>
                  </div>
                  <Button className="w-full h-18 rounded-2xl bg-[#00C853] hover:bg-[#00b24a] text-white font-black text-2xl shadow-2xl shadow-[#00C853]/40 transition-all hover:scale-[1.02] active:scale-[0.98]">
                    {dict.freeLearning.form.submit}
                  </Button>
                  <div className="flex items-center gap-3 justify-center text-white/30 text-xs font-bold">
                    <ShieldCheck className="h-4 w-4" />
                    <span>{dict.freeLearning.form.privacy}</span>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer Section */}
      <footer className="bg-white border-t border-border pt-32 pb-16">
        <div className="container-balanced">
          <div
            className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-20 text-center ${isRTL ? "sm:text-right" : "sm:text-left"} mb-24`}
          >
            <div className="space-y-8">
              <div
                className={`flex items-center ${isRTL ? "justify-center sm:justify-start" : "justify-center sm:justify-start"} gap-3`}
              >
                <div className="bg-primary p-2 rounded-xl">
                  <GraduationCap className="h-6 w-6 text-primary-foreground" />
                </div>
                <span className="text-2xl font-black tracking-tighter uppercase">Zenix</span>
              </div>
              <p className="text-muted-foreground font-medium leading-relaxed">{dict.footer.description}</p>
              <div className="pt-4 space-y-2 font-bold text-sm">
                <div
                  className={`flex items-center ${isRTL ? "justify-center sm:justify-start" : "justify-center sm:justify-start"} gap-2 text-primary`}
                >
                  <Sparkles className="h-4 w-4 text-primary" />
                  {dict.footer.motto}
                </div>
              </div>
            </div>

            <div className="space-y-10">
              <h4 className="font-black text-lg uppercase tracking-widest text-primary">{dict.footer.explore}</h4>
              <nav className="flex flex-col gap-5 font-bold text-lg">
                <a href="#" className="hover:text-primary transition-colors">
                  {dict.footer.links.home}
                </a>
                <a href="#games" className="hover:text-primary transition-colors">
                  {dict.footer.links.games}
                </a>
                <a href="#catalog" className="hover:text-primary transition-colors">
                  {dict.footer.links.catalog}
                </a>
                <a href="#" className="hover:text-primary transition-colors">
                  {dict.footer.links.levelTest}
                </a>
              </nav>
            </div>

            <div className="space-y-10">
              <h4 className="font-black text-lg uppercase tracking-widest text-primary">{dict.footer.support}</h4>
              <nav className="flex flex-col gap-5 font-bold text-muted-foreground">
                <a
                  href="#"
                  className={`hover:text-black flex items-center ${isRTL ? "justify-center sm:justify-start" : "justify-center sm:justify-start"} gap-3 transition-colors`}
                >
                  <ShieldCheck className="h-5 w-5 text-primary" /> {dict.footer.links.privacy}
                </a>
                <a
                  href="#"
                  className={`hover:text-black flex items-center ${isRTL ? "justify-center sm:justify-start" : "justify-center sm:justify-start"} gap-3 transition-colors`}
                >
                  <Scale className="h-5 w-5 text-primary" /> {dict.footer.links.terms}
                </a>
                <a
                  href="#"
                  className={`hover:text-black flex items-center ${isRTL ? "justify-center sm:justify-start" : "justify-center sm:justify-start"} gap-3 transition-colors`}
                >
                  <CheckCircle2 className="h-5 w-5 text-primary" /> {dict.footer.links.faq}
                </a>
                <a
                  href="#"
                  className={`hover:text-black flex items-center ${isRTL ? "justify-center sm:justify-start" : "justify-center sm:justify-start"} gap-3 transition-colors`}
                >
                  <MessageSquare className="h-5 w-5 text-primary" /> {dict.footer.links.contactUs}
                </a>
              </nav>
            </div>

            <div className="space-y-10">
              <h4 className="font-black text-lg uppercase tracking-widest text-primary">{dict.footer.contact}</h4>
              <div className="space-y-6 font-bold">
                <div className="space-y-1">
                  <div className="text-muted-foreground text-sm uppercase">Address</div>
                  <p className="text-lg">{dict.footer.contactInfo.address}</p>
                </div>
                <div className="space-y-1">
                  <div className="text-muted-foreground text-sm uppercase">Phone</div>
                  <p className="text-lg tracking-wider" dir="ltr">
                    {dict.footer.contactInfo.phone}
                  </p>
                </div>
                <div className="space-y-1">
                  <div className="text-muted-foreground text-sm uppercase">Email</div>
                  <p className="text-lg" dir="ltr">
                    {dict.footer.contactInfo.email}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-border pt-12">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
              <p className="text-muted-foreground font-bold text-sm">
                © {new Date().getFullYear()} EnglishZenix. {dict.footer.copyright}
              </p>
              <div className="flex gap-6">
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                  </svg>
                </a>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
