import { getDictionary, type Locale } from "@/lib/i18n"
import { AppShell } from "@/components/app-shell"
import { Trophy, Star, Medal, Award, Target, TrendingUp, Zap, Crown, BookOpen, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"

export default async function AchievementsPage({
  params,
}: {
  params: Promise<{ lang: Locale }>
}) {
  const { lang } = await params
  const dict = await getDictionary(lang)

  const achievements = [
    {
      id: "first-course",
      title: "اولین گام",
      description: "اولین درس را به پایان برسانید",
      icon: Star,
      completed: true,
      progress: 100,
      date: "۱۴۰۳/۱۰/۰۱",
      color: "text-yellow-500",
      bg: "bg-yellow-50",
    },
    {
      id: "week-streak",
      title: "هفت روز متوالی",
      description: "هفت روز پشت سر هم مطالعه کنید",
      icon: Zap,
      completed: true,
      progress: 100,
      date: "۱۴۰۳/۱۰/۰۸",
      color: "text-orange-500",
      bg: "bg-orange-50",
    },
    {
      id: "vocab-master",
      title: "استاد لغات",
      description: "۱۰۰ لغت جدید یاد بگیرید",
      icon: BookOpen,
      completed: true,
      progress: 100,
      date: "۱۴۰۳/۱۰/۱۸",
      color: "text-blue-500",
      bg: "bg-blue-50",
    },
    {
      id: "perfect-score",
      title: "نمره کامل",
      description: "در یک آزمون نمره ۱۰۰ بگیرید",
      icon: Target,
      completed: false,
      progress: 0,
      color: "text-green-500",
      bg: "bg-green-50",
    },
    {
      id: "course-complete",
      title: "تکمیل دوره",
      description: "یک دوره کامل را به پایان برسانید",
      icon: Trophy,
      completed: false,
      progress: 65,
      color: "text-purple-500",
      bg: "bg-purple-50",
    },
    {
      id: "social-butterfly",
      title: "مشارکت‌گرا",
      description: "در ۱۰ بحث کلاسی شرکت کنید",
      icon: Award,
      completed: false,
      progress: 40,
      color: "text-pink-500",
      bg: "bg-pink-50",
    },
  ]

  const stats = [
    {
      label: dict.achievements?.earned || "Achievements Earned",
      value: "۳",
      icon: Medal,
      color: "text-yellow-500",
      bg: "bg-yellow-50",
    },
    {
      label: dict.achievements?.totalScore || "Total Score",
      value: "۲,۴۰۰",
      icon: Trophy,
      color: "text-orange-500",
      bg: "bg-orange-50",
    },
    {
      label: dict.achievements?.rank || "Rank",
      value: "#۱۲",
      icon: Crown,
      color: "text-purple-500",
      bg: "bg-purple-50",
    },
    {
      label: dict.achievements?.weeklyGrowth || "Weekly Growth",
      value: "+۱۵٪",
      icon: TrendingUp,
      color: "text-green-500",
      bg: "bg-green-50",
    },
  ]

  const completedCount = achievements.filter((a) => a.completed).length
  const totalCount = achievements.length

  return (
    <AppShell lang={lang} dict={dict}>
      <div className="space-y-10">
        <header className="space-y-2">
          <h1 className="text-3xl font-black tracking-tight">{dict.achievements?.title || "Achievements & Medals"}</h1>
          <p className="text-muted-foreground font-medium">{dict.achievements?.subtitle || ""}</p>
        </header>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <div key={i} className="glass-card p-6 rounded-3xl shadow-soft flex flex-col gap-4">
              <div className={`h-10 w-10 rounded-xl ${stat.bg} ${stat.color} flex items-center justify-center`}>
                <stat.icon className="h-5 w-5" />
              </div>
              <div>
                <div className="text-2xl font-black tracking-tight">{stat.value}</div>
                <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mt-1">
                  {stat.label}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="glass-card p-8 rounded-3xl border border-border">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-xl font-black tracking-tight mb-2">{dict.achievements?.overallProgress || "Overall Progress"}</h2>
              <p className="text-sm text-muted-foreground font-medium">
                {completedCount} {dict.achievements?.achieved?.replace("{total}", totalCount.toString()) || `of ${totalCount} achievements earned`}
              </p>
            </div>
            <div className="text-3xl font-black text-primary">{Math.round((completedCount / totalCount) * 100)}%</div>
          </div>
          <div className="h-4 w-full bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-primary transition-all duration-500"
              style={{ width: `${(completedCount / totalCount) * 100}%` }}
            />
          </div>
        </div>

        <div>
          <h2 className="text-xl font-black tracking-tight mb-6 px-2">{dict.achievements?.allAchievements || "All Achievements"}</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {achievements.map((achievement) => (
              <div
                key={achievement.id}
                className={`glass-card p-6 rounded-3xl border border-border transition-smooth ${
                  achievement.completed ? "border-primary/30 bg-primary/5" : "opacity-75"
                }`}
              >
                <div className="flex items-start gap-4 mb-4">
                  <div
                    className={`h-14 w-14 rounded-2xl ${achievement.bg} ${achievement.color} flex items-center justify-center shrink-0 ${
                      achievement.completed ? "shadow-lg" : "opacity-50"
                    }`}
                  >
                    <achievement.icon className="h-7 w-7" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-black mb-1">{achievement.title}</h3>
                    <p className="text-sm text-muted-foreground font-medium">{achievement.description}</p>
                  </div>
                </div>

                {achievement.completed ? (
                  <div className="flex items-center gap-2 text-xs font-bold text-primary">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>{dict.achievements?.earnedOn?.replace("{date}", achievement.date) || `Earned on ${achievement.date}`}</span>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-xs font-bold">
                      <span className="text-muted-foreground">{dict.achievements?.progress || "Progress"}</span>
                      <span className="text-primary">{achievement.progress}%</span>
                    </div>
                    <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                      <div
                        className={`h-full ${achievement.color.replace("text-", "bg-")} transition-all duration-500`}
                        style={{ width: `${achievement.progress}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  )
}

