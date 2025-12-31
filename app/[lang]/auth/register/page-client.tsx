"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { GraduationCap, ArrowLeft, ArrowRight } from "lucide-react"
import Link from "next/link"
import type { Locale } from "@/lib/i18n-config"
import { useRegister } from "@/hooks/use-register"

type Dictionary = Awaited<ReturnType<typeof import("@/lib/i18n").getDictionary>>

export default function RegisterPageClient({
  lang,
  dict,
}: {
  lang: Locale
  dict: Dictionary
}) {
  const isRTL = lang === "fa"
  const auth = dict.auth as any
  
  const {
    currentStep,
    formData,
    errors,
    isLoading,
    updateField,
    handleSendOTP,
    handleVerifyOTP,
    handleCompleteRegistration,
    goToPreviousStep,
  } = useRegister(lang)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (currentStep === 1) {
      await handleSendOTP()
    } else if (currentStep === 2) {
      await handleVerifyOTP()
    } else if (currentStep === 3) {
      await handleCompleteRegistration()
    }
  }

  const renderTitle = () => {
    if (currentStep === 1) {
      return auth.phoneStepTitle || "Welcome! Let's start with your phone"
    }
    if (currentStep === 2) {
      return auth.otpStepTitle || "Enter verification code"
    }
    return auth.infoStepTitle || "Complete your profile"
  }

  const renderSubtitle = () => {
    if (currentStep === 1) {
      return (
        auth.phoneIranSubtitle ||
        "Enter your Iranian mobile number. We'll send you a verification code via SMS."
      )
    }
    if (currentStep === 2) {
      return (
        auth.otpStepSubtitle ||
        "We sent a code to your phone. For demo purposes, you can enter any 4–6 digit code."
      )
    }
    return (
      auth.infoStepSubtitle ||
      "Tell us a bit more about yourself to personalize your learning experience."
    )
  }

  // Format phone for display (remove +98 prefix)
  const displayPhone = formData.phone.replace(/^\+98/, "")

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
            <h1 className="text-3xl font-black tracking-tight">
              {renderTitle()}
            </h1>
            <p className="text-muted-foreground font-medium">
              {renderSubtitle()}
            </p>
            <div className="flex items-center justify-center gap-2 text-xs font-bold text-muted-foreground mt-1">
              <span className={currentStep === 1 ? "text-primary" : ""}>1</span>
              <span>•</span>
              <span className={currentStep === 2 ? "text-primary" : ""}>2</span>
              <span>•</span>
              <span className={currentStep === 3 ? "text-primary" : ""}>3</span>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="glass-card p-8 rounded-[2rem] shadow-elevated border border-border space-y-6"
          >
            {currentStep === 1 && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-muted-foreground px-1">
                    {dict.auth?.phone || "Phone Number"}
                  </label>
                  <div className="flex gap-2">
                    <div className="h-12 px-3 flex items-center rounded-xl bg-muted/50 border border-border text-xs font-black text-muted-foreground whitespace-nowrap">
                      +98
                    </div>
                    <Input
                      className="h-12 rounded-xl bg-muted/30 border-border focus:ring-primary font-bold"
                      type="tel"
                      placeholder={dict.auth?.phonePlaceholder || "9123456789"}
                      value={displayPhone}
                      onChange={(e) => {
                        const value = e.target.value.replace(/[^0-9]/g, "")
                        // Store with +98 prefix for API
                        updateField("phone", value ? `+98${value}` : "")
                      }}
                      required
                    />
                  </div>
                  <p className="text-[11px] text-muted-foreground px-1">
                    {auth.phoneIranHint ||
                      "Only Iranian mobile numbers starting with 9XXXXXXXXX are accepted."}
                  </p>
                  {errors.phone && (
                    <p className="text-xs text-destructive font-medium px-1">{errors.phone}</p>
                  )}
                </div>

                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full h-12 rounded-xl bg-primary text-primary-foreground font-black shadow-soft hover:bg-primary/90 transition-smooth disabled:opacity-50"
                >
                  {isLoading
                    ? (dict.common?.loading || "Loading...")
                    : (dict.auth?.sendCode || "Send Verification Code")}
                </Button>
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-muted-foreground px-1">
                    {auth.verificationCode || "Verification Code"}
                  </label>
                  <Input
                    className="h-12 rounded-xl bg-muted/30 border-border focus:ring-primary font-bold tracking-[0.3em] text-center"
                    inputMode="numeric"
                    maxLength={6}
                    placeholder="••••••"
                    value={formData.otpCode}
                    onChange={(e) => updateField("otpCode", e.target.value.replace(/[^0-9]/g, ""))}
                    required
                  />
                  {errors.otpCode && (
                    <p className="text-xs text-destructive font-medium px-1">{errors.otpCode}</p>
                  )}
                  <p className="text-[11px] text-muted-foreground px-1">
                    {auth.otpDemoHint ||
                      "For demo purposes, you can enter any 4–6 digit numeric code."}
                  </p>
                </div>

                <div className="flex gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    className="h-12 flex-1 rounded-xl font-bold"
                    onClick={goToPreviousStep}
                  >
                    {auth.changePhone || "Change Phone"}
                  </Button>
                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="h-12 flex-1 rounded-xl bg-primary text-primary-foreground font-black shadow-soft hover:bg-primary/90 transition-smooth disabled:opacity-50"
                  >
                    {isLoading
                      ? (dict.common?.loading || "Loading...")
                      : (auth.continue || "Continue")}
                  </Button>
                </div>
              </div>
            )}

            {currentStep === 3 && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-muted-foreground px-1">
                      {auth.firstName || "First Name"}
                    </label>
                    <Input
                      className="h-12 rounded-xl bg-muted/30 border-border focus:ring-primary font-bold"
                      value={formData.firstName}
                      onChange={(e) => updateField("firstName", e.target.value)}
                      required
                    />
                    {errors.firstName && (
                      <p className="text-xs text-destructive font-medium px-1">{errors.firstName}</p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-muted-foreground px-1">
                      {auth.lastName || "Last Name"}
                    </label>
                    <Input
                      className="h-12 rounded-xl bg-muted/30 border-border focus:ring-primary font-bold"
                      value={formData.lastName}
                      onChange={(e) => updateField("lastName", e.target.value)}
                      required
                    />
                    {errors.lastName && (
                      <p className="text-xs text-destructive font-medium px-1">{errors.lastName}</p>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-muted-foreground px-1">
                    {dict.auth?.email || "Email"}
                  </label>
                  <Input
                    className="h-12 rounded-xl bg-muted/30 border-border focus:ring-primary font-bold"
                    type="email"
                    placeholder="name@example.com"
                    value={formData.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    required
                  />
                  {errors.email && (
                    <p className="text-xs text-destructive font-medium px-1">{errors.email}</p>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-muted-foreground px-1">
                      {auth.age || "Age"}
                    </label>
                    <Input
                      className="h-12 rounded-xl bg-muted/30 border-border focus:ring-primary font-bold"
                      inputMode="numeric"
                      maxLength={3}
                      value={formData.age}
                      onChange={(e) => updateField("age", e.target.value.replace(/[^0-9]/g, ""))}
                      required
                    />
                    {errors.age && (
                      <p className="text-xs text-destructive font-medium px-1">{errors.age}</p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-muted-foreground px-1">
                      {auth.job || "Job"}
                    </label>
                    <Input
                      className="h-12 rounded-xl bg-muted/30 border-border focus:ring-primary font-bold"
                      value={formData.job}
                      onChange={(e) => updateField("job", e.target.value)}
                      required
                    />
                    {errors.job && (
                      <p className="text-xs text-destructive font-medium px-1">{errors.job}</p>
                    )}
                  </div>
                </div>

                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full h-12 rounded-xl bg-primary text-primary-foreground font-black shadow-soft hover:bg-primary/90 transition-smooth disabled:opacity-50"
                >
                  {isLoading
                    ? (dict.common?.loading || "Loading...")
                    : (dict.auth?.register || "Create Account")}
                </Button>
              </div>
            )}

          </form>

          <p className="text-center text-sm font-medium text-muted-foreground">
            {dict.auth?.alreadyHaveAccount ?? "Already have an account?"}{' '}
            <Link
              href={`/${lang}/auth`}
              className="text-primary font-black hover:underline"
            >
              {dict.auth?.login ?? "Login"}
            </Link>
          </p>
        </div>
      </main>
    </div>
  )
}
