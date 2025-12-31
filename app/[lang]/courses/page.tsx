import { getDictionary, type Locale } from "@/lib/i18n"
import { AppShell } from "@/components/app-shell"
import { Search, Filter, PlayCircle, Clock, BookOpen, Star } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default async function CoursesPage({
  params,
}: {
  params: Promise<{ lang: Locale }>
}) {
  const { lang } = await params
  const dict = await getDictionary(lang)

  const categories = [
    dict.courses?.allCourses || "All Courses",
    dict.courses?.grammar || "Grammar",
    dict.courses?.conversation || "Conversation",
    dict.courses?.ielts || "IELTS",
    dict.courses?.business || "Business"
  ]

  const courses = [
    {
      id: "b1-mastery",
      level: "B1",
      title: "تسلط بر سطح متوسط (B1)",
      description: "آموزش جامع ساختارهای پیچیده و تقویت مهارت شنیداری.",
      progress: 65,
      lessons: 24,
      duration: "12 ساعت",
      instructor: "سارا احمدی",
      rating: 4.8,
    },
    {
      id: "ielts-speaking",
      level: "C1",
      title: "تکنیک‌های طلایی Speaking آیلتس",
      description: "آمادگی برای کسب نمره +۷ در آزمون اسپیکینگ آیلتس.",
      progress: 0,
      lessons: 15,
      duration: "8 ساعت",
      instructor: "علی رضایی",
      rating: 4.9,
    },
    {
      id: "business-english",
      level: "B2",
      title: "انگلیسی برای محیط کار و تجارت",
      description: "نامه‌نگاری، جلسات و مذاکرات بین‌المللی به زبان انگلیسی.",
      progress: 10,
      lessons: 20,
      duration: "10 ساعت",
      instructor: "نیما فرهمند",
      rating: 4.7,
    },
    {
      id: "vocabulary-boost",
      level: "A2",
      title: "تقویت دایره لغات ضروری",
      description: "یادگیری ۱۰۰۰ لغت پرکاربرد در زندگی روزمره.",
      progress: 90,
      lessons: 30,
      duration: "15 ساعت",
      instructor: "مریم حسینی",
      rating: 4.9,
    },
  ]

  return (
    <AppShell lang={lang} dict={dict}>
      <div id="courses" className="space-y-10">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-2">
            <h1 className="text-3xl font-black tracking-tight">{dict.courses?.title || "Discover New Courses"}</h1>
            <p className="text-muted-foreground font-medium">{dict.courses?.subtitle || ""}</p>
          </div>
          <div className="flex gap-3 w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
              <Search className="absolute start-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder={dict.courses?.search || "Search courses..."}
                className="ps-10 h-11 rounded-xl bg-muted/30 border-transparent font-bold"
              />
            </div>
            <Button variant="secondary" className="h-11 px-4 rounded-xl gap-2 font-bold">
              <Filter className="h-4 w-4" /> {dict.courses?.filter || "Filter"}
            </Button>
          </div>
        </header>

        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map((cat, i) => (
            <Button
              key={cat}
              variant={i === 0 ? "primary" : "secondary"}
              className={`rounded-full px-6 h-10 font-black text-sm transition-smooth shrink-0 ${i === 0 ? "bg-primary text-primary-foreground shadow-soft" : ""}`}
            >
              {cat}
            </Button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {courses.map((course) => (
            <Link key={course.id} href={`/${lang}/courses/${course.id}`} className="group">
              <div className="glass-card rounded-[2.5rem] overflow-hidden flex flex-col h-full border border-border shadow-soft transition-smooth hover-lift">
                <div className="aspect-video relative bg-muted group-hover:bg-primary/5 transition-smooth flex items-center justify-center overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                  <div className="absolute top-4 start-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest text-primary shadow-sm">
                    سطح {course.level}
                  </div>
                  <PlayCircle className="h-14 w-14 text-white/80 group-hover:text-primary group-hover:scale-110 transition-smooth" />

                  {course.progress > 0 && (
                    <div className="absolute bottom-0 inset-x-0 h-1.5 bg-black/10">
                      <div className="h-full bg-primary" style={{ width: `${course.progress}%` }} />
                    </div>
                  )}
                </div>

                <div className="p-8 flex-1 flex flex-col">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-black leading-tight group-hover:text-primary transition-smooth">
                      {course.title}
                    </h3>
                    <div className="flex items-center gap-1 text-xs font-bold text-orange-500 bg-orange-50 px-2 py-1 rounded-lg">
                      <Star className="h-3 w-3 fill-current" /> {course.rating}
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground font-medium mb-8 flex-1">{course.description}</p>

                  <div className="flex items-center justify-between pt-6 border-t border-border mt-auto">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-muted-foreground">
                        <BookOpen className="h-4 w-4" /> {course.lessons} درس
                      </div>
                      <div className="flex items-center gap-1.5 text-xs font-bold text-muted-foreground">
                        <Clock className="h-4 w-4" /> {course.duration}
                      </div>
                    </div>
                    <div className="text-xs font-black text-muted-foreground italic">استاد {course.instructor}</div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </AppShell>
  )
}
