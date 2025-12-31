"use client"

import React from "react"
import type { Locale } from "@/lib/i18n-config"
import { GraduationCap, CheckCircle2 } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

type Dictionary = Awaited<ReturnType<typeof import("@/lib/i18n").getDictionary>>

export default function LevelTestPage({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const isRTL = lang === "fa"
  const [step, setStep] = React.useState(0)
  const [answers, setAnswers] = React.useState<number[]>([])

  const steps = [
    {
      title: "انتخاب هدف یادگیری",
      description: "برای شروع، هدف اصلی خود را از یادگیری زبان انتخاب کنید.",
      options: ["مهاجرت", "ارتقای شغلی", "سفر و تفریح", "علاقه شخصی"],
    },
    {
      title: "ارزیابی دایره لغات",
      description: "کدام یک از این کلمات با 'Education' مترادف است؟",
      options: ["Learning", "Working", "Playing", "Driving"],
      correct: 0,
    },
    {
      title: "درک مطلب پایه",
      description: "She ______ to the store yesterday.",
      options: ["Go", "Gone", "Went", "Goes"],
      correct: 2,
    },
    {
      title: "گرامر متوسط",
      description: "If I _____ rich, I would travel the world.",
      options: ["am", "was", "were", "be"],
      correct: 2,
    },
    {
      title: "مکالمه روزمره",
      description: "Which phrase is correct for ordering food?",
      options: ["I want food", "Can I have the menu, please?", "Give me food", "Food now"],
      correct: 1,
    },
    {
      title: "درک مطلب پیشرفته",
      description: "The company's profits have _____ significantly this year.",
      options: ["increased", "decreased", "remained", "stopped"],
      correct: 0,
    },
  ]

  const handleAnswer = (optionIndex: number) => {
    setAnswers([...answers, optionIndex])
    if (step < steps.length - 1) {
      setStep(step + 1)
    } else {
      // Test completed
      setStep(steps.length)
    }
  }

  const progress = step < steps.length ? ((step + 1) / steps.length) * 100 : 100
  const isComplete = step >= steps.length

  // Calculate score
  const score = answers.reduce((acc, answer, index) => {
    const stepData = steps[index]
    if (stepData.correct !== undefined && answer === stepData.correct) {
      return acc + 1
    }
    return acc
  }, 0)

  const level = score >= 5 ? "B2" : score >= 4 ? "B1" : score >= 3 ? "A2" : score >= 2 ? "A1" : "A1"

  return (
    <div className="min-h-screen bg-background flex flex-col font-sans" dir={isRTL ? "rtl" : "ltr"}>
      <header className="p-6 border-b border-border bg-background/80 backdrop-blur-md sticky top-0 z-50">
        <div className="container-balanced flex justify-between items-center">
          <Link href={`/${lang}`} className="flex items-center gap-2">
            <div className="bg-primary p-1.5 rounded-xl">
              <GraduationCap className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-lg font-black tracking-tight uppercase">Zenix</span>
          </Link>
          {!isComplete && (
            <div className="text-xs font-black text-muted-foreground uppercase tracking-widest">
              {dict.levelTest?.step?.replace("{current}", (step + 1).toString()).replace("{total}", steps.length.toString()) || `Step ${step + 1} of ${steps.length}`}
            </div>
          )}
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center p-6 sm:p-12">
        {!isComplete ? (
          <div className="w-full max-w-2xl space-y-12">
            {/* Progress Bar at Top */}
            <div className="pb-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-muted-foreground">
                  {step + 1} / {steps.length}
                </span>
                <span className="text-sm font-medium text-muted-foreground">
                  {Math.round(progress)}%
                </span>
              </div>
              <div className="h-3 w-full bg-muted rounded-full overflow-hidden relative">
                <div
                  className="h-full bg-[#00C853] transition-all duration-500 ease-out"
                  style={{ 
                    width: `${progress}%`,
                    transformOrigin: 'left',
                    animation: 'progressUp 0.5s ease-out'
                  }}
                />
              </div>
            </div>

            <div className="space-y-4 text-center">
              <h1 className="text-3xl sm:text-4xl font-black tracking-tight">{steps[step].title}</h1>
              <p className="text-lg text-muted-foreground font-medium">{steps[step].description}</p>
            </div>

            <div className="grid gap-4">
              {steps[step].options.map((option, i) => (
                <button
                  key={i}
                  onClick={() => handleAnswer(i)}
                  className="group relative flex items-center justify-between p-6 rounded-3xl border-2 border-border bg-card hover:border-primary/40 hover:bg-primary/5 transition-smooth text-start"
                >
                  <span className="text-lg font-bold group-hover:text-primary transition-smooth">{option}</span>
                  <div className="h-6 w-6 rounded-full border-2 border-border group-hover:border-primary flex items-center justify-center transition-smooth">
                    <div className="h-2 w-2 rounded-full bg-primary opacity-0 group-hover:opacity-100 transition-smooth" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="w-full max-w-2xl space-y-8 text-center">
            <div className="space-y-4">
              <div className="inline-flex bg-primary p-4 rounded-3xl shadow-soft mx-auto">
                <CheckCircle2 className="h-12 w-12 text-primary-foreground" />
              </div>
              <h1 className="text-3xl sm:text-4xl font-black tracking-tight">آزمون به پایان رسید!</h1>
              <p className="text-lg text-muted-foreground font-medium">
                شما {score} از {steps.filter((s) => s.correct !== undefined).length} سوال را به درستی پاسخ دادید
              </p>
            </div>

            <div className="glass-card p-8 rounded-3xl border border-border">
              <div className="space-y-4">
                <div className="text-6xl font-black text-primary mb-4">{level}</div>
                <h2 className="text-2xl font-black">{dict.levelTest?.suggestedLevel || "Your Suggested Level"}</h2>
                <p className="text-muted-foreground font-medium">
                  {level === "B2" || level === "B1"
                    ? (dict.levelTest?.congrats || "Congratulations! You're ready for advanced courses.")
                    : (dict.levelTest?.beginner || "Start with beginner and basic courses.")}
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href={`/${lang}/courses`}>
                <Button className="rounded-xl h-12 px-8 font-black bg-primary text-primary-foreground shadow-soft">
                  {dict.levelTest?.viewCourses || "View Courses"}
                </Button>
              </Link>
              <Link href={`/${lang}/dashboard`}>
                <Button variant="outline" className="rounded-xl h-12 px-8 font-black">
                  {dict.levelTest?.goToDashboard || "Go to Dashboard"}
                </Button>
              </Link>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

