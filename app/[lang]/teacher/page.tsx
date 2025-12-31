import Link from "next/link"    

/**
 * Teacher dashboard page.
 *
 * This page provides an overview of the teacher's classes, students, and lessons.
 * It also provides quick access to common actions such as creating a new class, viewing students, and generating a report.
 *
 * The page is divided into three sections: a header, statistics, and main content.
 * The header section contains the title and a brief description.
 * The statistics section contains three cards with information about the number of active classes, the number of students, and the completion rate of lessons.
 * The main content section contains two cards with information about recent activities and quick access to common actions.
 */
export default function TeacherDashboardPage() {
  return (
    <main className="flex min-h-screen flex-col gap-6 p-6">
      {/* هدر */}
      <section>
        <h1 className="text-2xl font-black tracking-tight">
          داشبورد مدرس
        </h1>
        <p className="text-sm text-muted-foreground">
          مدیریت کلاس‌ها، هنرجوها و روند پیشرفت
        </p>
      </section>

      {/* آمار */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard title="کلاس‌های فعال" value="۳" />
        <StatCard title="تعداد هنرجوها" value="۱۸" />
        <StatCard title="نرخ تکمیل دوره" value="٪۶۵" />
      </section>

      {/* محتوای اصلی */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* فعالیت‌ها */}
        <div className="lg:col-span-2 rounded-xl border p-4">
          <h2 className="mb-3 font-semibold">فعالیت‌های اخیر</h2>
          <ul className="space-y-2 text-sm">
            <li>یک هنرجوی جدید به کلاس اضافه شد</li>
            <li>تمرین یکی از هنرجوها بررسی شد</li>
            <li>یک کلاس با موفقیت به پایان رسید</li>
          </ul>
        </div>

        {/* اکشن سریع */}
        <div className="rounded-xl border p-4">
          <h2 className="mb-3 font-semibold">دسترسی سریع</h2>
          <div className="flex flex-col gap-2">
           <Link
  href="teacher/courses/new"
  className="rounded-lg bg-primary px-4 py-2 text-sm text-primary-foreground text-center"
>
  ایجاد کلاس جدید
</Link>

<Link
  href="/teacher/students"
  className="rounded-lg border px-4 py-2 text-sm text-center"
>
  مشاهده هنرجوها
</Link>

<Link
  href="/teacher/reports"
  className="rounded-lg border px-4 py-2 text-sm text-center"
>
  گزارش عملکرد
</Link>

          </div>
        </div>
      </section>
    </main>
  )
}

function StatCard({
  title,
  value,
}: {
  title: string
  value: string
}) {
  return (
    <div className="rounded-xl border p-4">
      <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
        {title}
      </p>
      <p className="mt-2 text-2xl font-black">{value}</p>
    </div>
  )
}
