"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { GraduationCap, ArrowLeft, ArrowRight, Github, Chrome } from "lucide-react"
import Link from "next/link"
import type { Locale } from "@/lib/i18n-config"

type Dictionary = Awaited<ReturnType<typeof import("@/lib/i18n").getDictionary>>

export default function AuthPageClient({
  lang,
  dict,
}: {
  lang: Locale
  dict: Dictionary
}) {
  const router = useRouter()
  const isRTL = lang === "fa"
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    
    // Simulate login (for MVP demo purposes - no database)
    setTimeout(() => {
      setIsLoading(false)
      // Redirect to dashboard after "login"
      router.push(`/${lang}/dashboard`)
    }, 1000)
  }

  return (
    <div className="min-h-screen flex flex-col bg-background font-sans" dir={isRTL ? "rtl" : "ltr"}>
      <header className="p-6">
        <Link
          href={`/${lang}`}
          className="inline-flex items-center gap-2 text-sm font-bold text-muted-foreground hover:text-foreground transition-smooth"
        >
          {isRTL ? <ArrowRight className="h-4 w-4" /> : <ArrowLeft className="h-4 w-4" />}
          {dict.auth?.backToHome || "Back to Home"}
        </Link>
      </header>

      <main className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center space-y-3">
            <div className="inline-flex bg-primary p-2.5 rounded-2xl shadow-soft mx-auto mb-2">
              <GraduationCap className="h-8 w-8 text-primary-foreground" />
            </div>
            <h1 className="text-3xl font-black tracking-tight">{dict.auth?.welcome || "Welcome"}</h1>
            <p className="text-muted-foreground font-medium">{dict.auth?.subtitle || ""}</p>
          </div>

          <form onSubmit={handleLogin} className="glass-card p-8 rounded-[2rem] shadow-elevated border border-border space-y-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-muted-foreground px-1">
                  {dict.auth?.emailOrUsername || "Email or Username"}
                </label>
                <Input
                  className="h-12 rounded-xl bg-muted/30 border-border focus:ring-primary font-bold"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-center px-1">
                  <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">{dict.auth?.password || "Password"}</label>
                  <button type="button" className="text-[10px] font-bold text-primary hover:underline">{dict.auth?.forgotPassword || "Forgot Password?"}</button>
                </div>
                <Input
                  className="h-12 rounded-xl bg-muted/30 border-border focus:ring-primary font-bold"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            <Button 
              type="submit"
              disabled={isLoading}
              className="w-full h-12 rounded-xl bg-primary text-primary-foreground font-black shadow-soft hover:bg-primary/90 transition-smooth disabled:opacity-50"
            >
              {isLoading ? (dict.common?.loading || "Loading...") : (dict.auth?.login || "Login to Account")}
            </Button>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-border" />
              </div>
              <div className="relative flex justify-center text-xs uppercase font-bold">
                <span className="bg-card px-3 text-muted-foreground">{dict.auth?.orContinue || "Or continue with"}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Button type="button" variant="outline" className="h-12 rounded-xl font-bold gap-2 bg-transparent">
                <Chrome className="h-4 w-4" /> Google
              </Button>
              <Button type="button" variant="outline" className="h-12 rounded-xl font-bold gap-2 bg-transparent">
                <Github className="h-4 w-4" /> GitHub
              </Button>
            </div>
          </form>
<p className="text-center text-sm font-medium text-muted-foreground">
  {dict.auth?.noAccount ?? "Don't have an account?"}{' '}
  <Link
    href={`/${lang}/auth/register`}
    className="text-primary font-black hover:underline"
  >
    {dict.auth?.signup ?? 'Sign up for Zenix'}
  </Link>
</p>

        </div>
      </main>
    </div>
  )
}

