import { getDictionary, type Locale } from "@/lib/i18n"
import { AppShell } from "@/components/app-shell"
import { Trophy, Clock, BookOpen, TrendingUp, CheckCircle2, PlayCircle, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

export default async function DashboardPage({
  params,
}: {
  params: Promise<{ lang: Locale }>
}) {
  const { lang } = await params
  const dict = await getDictionary(lang)

  return (
    <AppShell lang={lang} dict={dict}>
      <div id="dashboard" className="space-y-10">
        <header className="space-y-2">
          <h1 className="text-3xl font-black tracking-tight">{dict.dashboard?.greeting || "Hello 👋"}</h1>
          <p className="text-muted-foreground font-medium">{dict.dashboard?.subtitle || ""}</p>
        </header>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: Clock,
              label: dict.dashboard?.studyTime || "Study Time",
              value: "12.5h",
              trend: "+2.4h",
              color: "text-blue-500",
              bg: "bg-blue-50",
            },
            {
              icon: CheckCircle2,
              label: dict.dashboard?.completedLessons || "Completed Lessons",
              value: "18",
              trend: "+3",
              color: "text-[#00C853]",
              bg: "bg-[#00C853]/10",
            },
            {
              icon: BookOpen,
              label: dict.dashboard?.newWords || "New Words",
              value: "450",
              trend: "+120",
              color: "text-orange-500",
              bg: "bg-orange-50",
            },
            {
              icon: Trophy,
              label: dict.dashboard?.experiencePoints || "Experience Points",
              value: "2,400",
              trend: "+350",
              color: "text-purple-500",
              bg: "bg-purple-50",
            },
          ].map((stat, i) => (
            <div key={i} className="glass-card p-6 rounded-3xl shadow-soft flex flex-col gap-4">
              <div className={`h-10 w-10 rounded-xl ${stat.bg} ${stat.color} flex items-center justify-center`}>
                <stat.icon className="h-5 w-5" />
              </div>
              <div>
                <div className="text-2xl font-black tracking-tight">{stat.value}</div>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                    {stat.label}
                  </span>
                  <span className={`text-[10px] font-bold ${stat.color} flex items-center gap-1`}>
                    <TrendingUp className="h-3 w-3" /> {stat.trend}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-xl font-black tracking-tight px-2">{dict.dashboard?.continueLearning || "Continue Learning"}</h2>
            <div className="glass-card rounded-3xl p-8 border-primary/20 bg-primary/5 flex flex-col sm:flex-row gap-8 items-center justify-between">
              <div className="flex gap-6 items-center">
                <div className="h-20 w-20 rounded-2xl bg-primary flex items-center justify-center text-primary-foreground shadow-elevated">
                  <PlayCircle className="h-10 w-10" />
                </div>
                <div className="space-y-1">
                  <div className="text-xs font-black text-primary uppercase tracking-widest">سطح متوسط (B1)</div>
                  <h3 className="text-2xl font-black">ساختارهای شرطی نوع دوم</h3>
                  <p className="text-sm font-medium text-muted-foreground">درس ۵ از ۱۲ • ۱۵ دقیقه باقی‌مانده</p>
                </div>
              </div>
              <Button className="rounded-xl h-12 px-8 font-black bg-primary text-primary-foreground hover:bg-primary/90 transition-smooth">
                {dict.dashboard?.continueWatching || "Continue Watching"}
              </Button>
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-xl font-black tracking-tight px-2">{dict.dashboard?.weeklySchedule || "Weekly Schedule"}</h2>
            <div className="glass-card rounded-3xl p-6 space-y-6">
              {[
                { day: "شنبه", time: "18:30", type: "کلاس گروهی" },
                { day: "دوشنبه", time: "19:00", type: "مشاوره فردی" },
                { day: "چهارشنبه", time: "18:30", type: "کلاس گروهی" },
              ].map((event, i) => (
                <div key={i} className="flex items-center gap-4 group cursor-pointer">
                  <div className="h-12 w-12 rounded-2xl bg-secondary flex flex-col items-center justify-center group-hover:bg-primary/10 transition-smooth">
                    <span className="text-[10px] font-black text-muted-foreground">{event.day}</span>
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-black">{event.type}</div>
                    <div className="text-xs font-bold text-muted-foreground">{event.time}</div>
                  </div>
                  <Button variant="ghost" size="icon" className="rounded-full h-8 w-8">
                    <ArrowLeft className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  )
}
