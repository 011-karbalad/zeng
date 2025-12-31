import { getDictionary, type Locale } from "@/lib/i18n"
import { AppShell } from "@/components/app-shell"
import { PlayCircle, Clock, CheckCircle2, Lock, ArrowLeft, ArrowRight, Star, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ lang: Locale; id: string }>
}) {
  const { lang, id } = await params
  const dict = await getDictionary(lang)
  const isRTL = lang === "fa"

  const curriculum = [
    { title: "مقدمه و آشنایی با ساختار", duration: "10:25", completed: true, locked: false },
    { title: "کاربرد اول: جملات شرطی واقعی", duration: "18:40", completed: true, locked: false },
    { title: "کاربرد دوم: جملات شرطی فرضی", duration: "22:15", completed: false, locked: false },
    { title: "تمرین‌های تعاملی بخش اول", duration: "15:00", completed: false, locked: true },
    { title: "تفاوت If و Whether در شرطی‌ها", duration: "14:30", completed: false, locked: true },
    { title: "پروژه نهایی فصل", duration: "30:00", completed: false, locked: true },
  ]

  return (
    <AppShell lang={lang} dict={dict}>
      <div className="space-y-12">
        <Link
          href={`/${lang}/courses`}
          className="inline-flex items-center gap-2 text-sm font-bold text-muted-foreground hover:text-primary transition-smooth"
        >
          {isRTL ? <ArrowRight className="h-4 w-4" /> : <ArrowLeft className="h-4 w-4" />}
          بازگشت به لیست دوره‌ها
        </Link>

        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-12">
            <header className="space-y-6">
              <div className="flex items-center gap-3">
                <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border border-primary/20">
                  سطح B1 • متوسط
                </span>
                <div className="flex items-center gap-1 text-xs font-bold text-orange-500">
                  <Star className="h-3 w-3 fill-current" /> ۴.۸ (۱۲۰ نظر)
                </div>
              </div>
              <h1 className="text-4xl lg:text-5xl font-black leading-tight tracking-tight">ساختارهای شرطی نوع دوم</h1>
              <p className="text-xl text-muted-foreground font-medium leading-relaxed max-w-2xl">
                در این دوره یاد می‌گیرید چگونه درباره موقعیت‌های فرضی و خیالی در زمان حال و آینده صحبت کنید.
              </p>

              <div className="flex items-center gap-8 pt-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center">
                    <User className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-muted-foreground">مدرس دوره</div>
                    <div className="text-sm font-black">استاد سارا احمدی</div>
                  </div>
                </div>
                <div className="h-10 w-px bg-border" />
                <div className="flex gap-6">
                  <div className="text-center">
                    <div className="text-xs font-bold text-muted-foreground">درس‌ها</div>
                    <div className="text-sm font-black text-foreground">۱۲</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xs font-bold text-muted-foreground">زمان</div>
                    <div className="text-sm font-black text-foreground">۱۵ ساعت</div>
                  </div>
                </div>
              </div>
            </header>

            <div className="space-y-6">
              <h2 className="text-2xl font-black tracking-tight px-2">محتوای دوره</h2>
              <div className="glass-card rounded-[2.5rem] overflow-hidden border border-border">
                {curriculum.map((lesson, i) => (
                  <div
                    key={i}
                    className={`flex items-center justify-between p-6 hover:bg-muted/30 transition-smooth group cursor-pointer ${i !== curriculum.length - 1 ? "border-b border-border" : ""}`}
                  >
                    <div className="flex items-center gap-6">
                      <div
                        className={`h-10 w-10 rounded-xl flex items-center justify-center transition-smooth ${lesson.completed ? "bg-primary/10 text-primary" : "bg-secondary text-muted-foreground"}`}
                      >
                        {lesson.completed ? (
                          <CheckCircle2 className="h-5 w-5" />
                        ) : lesson.locked ? (
                          <Lock className="h-5 w-5" />
                        ) : (
                          <PlayCircle className="h-5 w-5 group-hover:text-primary" />
                        )}
                      </div>
                      <div className="space-y-1">
                        <div
                          className={`text-sm font-black transition-smooth ${lesson.locked ? "text-muted-foreground" : "text-foreground group-hover:text-primary"}`}
                        >
                          {lesson.title}
                        </div>
                        <div className="text-xs font-bold text-muted-foreground flex items-center gap-3">
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" /> {lesson.duration}
                          </span>
                          {lesson.completed && <span className="text-primary">کامل شده</span>}
                        </div>
                      </div>
                    </div>
                    {!lesson.locked && (
                      <Button variant="ghost" size="sm" className="rounded-xl font-bold text-xs">
                        مشاهده
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="space-y-8">
            <div className="glass-card p-8 rounded-[2.5rem] border-primary/20 shadow-elevated bg-white sticky top-28">
              <div className="aspect-video relative rounded-2xl bg-muted mb-8 overflow-hidden group cursor-pointer shadow-soft">
                <img
                  src="/online-class-preview.jpg"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-smooth"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <PlayCircle className="h-16 w-16 text-white" />
                </div>
              </div>

              <div className="space-y-6">
                <div className="flex justify-between items-center text-xs font-black uppercase tracking-widest text-muted-foreground">
                  <span>میزان پیشرفت شما</span>
                  <span className="text-primary">۳۵٪</span>
                </div>
                <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-primary w-[35%]" />
                </div>

                <div className="space-y-4 pt-4">
                  <Button className="w-full h-14 rounded-2xl bg-primary text-primary-foreground font-black text-lg shadow-elevated hover:bg-primary/90 transition-smooth">
                    ادامه یادگیری
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full h-14 rounded-2xl font-black text-lg border-2 bg-transparent"
                  >
                    دانلود منابع دوره
                  </Button>
                </div>

                <p className="text-[10px] text-center font-bold text-muted-foreground">
                  دسترسی نامحدود به محتوای دوره برای تمام اعضای زنیکس
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </AppShell>
  )
}
