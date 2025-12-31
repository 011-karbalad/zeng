# راهنمای مدیریت پروژه ZEnglish (Zenix)

## 📋 فهرست مطالب
1. [معرفی پروژه](#معرفی-پروژه)
2. [ساختار پروژه](#ساختار-پروژه)
3. [نصب و راه‌اندازی](#نصب-و-راه‌اندازی)
4. [اجرای پروژه](#اجرای-پروژه)
5. [ساختار صفحات](#ساختار-صفحات)
6. [تنظیمات i18n](#تنظیمات-i18n)
7. [اضافه کردن صفحه جدید](#اضافه-کردن-صفحه-جدید)
8. [تست و Build](#تست-و-build)

---

## معرفی پروژه

**ZEnglish (Zenix)** یک پلتفرم آموزش زبان انگلیسی است که با Next.js 16 و React 19 ساخته شده است. این پروژه از سیستم چندزبانه (i18n) پشتیبانی می‌کند و دارای رابط کاربری مدرن و ریسپانسیو است.

### تکنولوژی‌های استفاده شده:
- **Next.js 16.0.10** - فریمورک React
- **React 19.2.0** - کتابخانه UI
- **TypeScript** - تایپ‌های استاتیک
- **Tailwind CSS 4** - استایل‌دهی
- **Radix UI** - کامپوننت‌های UI
- **Lucide React** - آیکون‌ها

---

## ساختار پروژه

```
zen/
├── app/                      # Next.js App Router
│   ├── [lang]/              # صفحات با زبان
│   │   ├── achievements/    # صفحه دستاوردها
│   │   ├── auth/            # صفحه ورود/ثبت‌نام
│   │   ├── courses/         # صفحات دوره‌ها
│   │   ├── dashboard/       # داشبورد کاربر
│   │   ├── level-test/      # آزمون تعیین سطح
│   │   ├── profile/         # پروفایل کاربر
│   │   ├── settings/        # تنظیمات
│   │   └── layout.tsx       # Layout اصلی
│   ├── layout.tsx           # Root Layout
│   └── page.tsx             # صفحه اصلی (redirect)
│
├── components/              # کامپوننت‌های React
│   ├── app-shell.tsx        # Shell اصلی اپلیکیشن
│   ├── landing-page.tsx     # صفحه لندینگ
│   ├── language-switcher.tsx # تعویض زبان
│   └── ui/                  # کامپوننت‌های UI
│
├── lib/                     # توابع و ابزارها
│   ├── dictionaries/        # فایل‌های ترجمه
│   │   ├── en.json          # انگلیسی
│   │   ┌── fa.json          # فارسی
│   ├── i18n-config.ts       # تنظیمات i18n
│   ├── i18n.ts              # توابع i18n
│   └── utils.ts             # توابع کمکی
│
├── middleware.ts            # Middleware Next.js (i18n routing)
├── next.config.mjs          # تنظیمات Next.js
├── package.json             # وابستگی‌ها
└── tsconfig.json            # تنظیمات TypeScript
```

---

## نصب و راه‌اندازی

### پیش‌نیازها:
- Node.js 18+ 
- npm یا pnpm یا yarn

### مراحل نصب:

1. **کلون کردن پروژه** (در صورت وجود repository):
```bash
git clone <repository-url>
cd zen
```

2. **نصب وابستگی‌ها**:
```bash
npm install
# یا
pnpm install
```

3. **اجرای پروژه در حالت توسعه**:
```bash
npm run dev
```

پروژه در آدرس `http://localhost:3000` در دسترس خواهد بود.

---

## اجرای پروژه

### دستورات موجود:

```bash
# اجرای در حالت توسعه
npm run dev

# ساخت نسخه Production
npm run build

# اجرای نسخه Production
npm start

# بررسی کد (Lint)
npm run lint
```

### پورت‌ها:
- **Development**: `http://localhost:3000`
- **Production**: بعد از `npm run build` و `npm start`

---

## ساختار صفحات

### صفحات موجود:

1. **Landing Page** (`/[lang]/`)
   - صفحه اصلی و معرفی
   - مسیر: `app/[lang]/page.tsx`

2. **Dashboard** (`/[lang]/dashboard`)
   - داشبورد کاربر با آمار و پیشرفت
   - مسیر: `app/[lang]/dashboard/page.tsx`

3. **Courses** (`/[lang]/courses`)
   - لیست دوره‌ها
   - مسیر: `app/[lang]/courses/page.tsx`

4. **Course Detail** (`/[lang]/courses/[id]`)
   - جزئیات یک دوره
   - مسیر: `app/[lang]/courses/[id]/page.tsx`

5. **Achievements** (`/[lang]/achievements`)
   - دستاوردها و مدال‌ها
   - مسیر: `app/[lang]/achievements/page.tsx`

6. **Profile** (`/[lang]/profile`)
   - پروفایل کاربر
   - مسیر: `app/[lang]/profile/page.tsx`

7. **Settings** (`/[lang]/settings`)
   - تنظیمات کاربر
   - مسیر: `app/[lang]/settings/page.tsx`

8. **Level Test** (`/[lang]/level-test`)
   - آزمون تعیین سطح
   - مسیر: `app/[lang]/level-test/page.tsx`

9. **Auth** (`/[lang]/auth`)
   - ورود و ثبت‌نام
   - مسیر: `app/[lang]/auth/page.tsx`

---

## تنظیمات i18n

### زبان‌های پشتیبانی شده:
- **فارسی (fa)** - زبان پیش‌فرض
- **انگلیسی (en)**

### فایل‌های ترجمه:
- `lib/dictionaries/fa.json` - ترجمه‌های فارسی
- `lib/dictionaries/en.json` - ترجمه‌های انگلیسی

### نحوه استفاده در کامپوننت:

```typescript
// در Server Component
import { getDictionary } from "@/lib/i18n"

export default async function Page({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params
  const dict = await getDictionary(lang)
  
  return <div>{dict.nav.home}</div>
}
```

### اضافه کردن زبان جدید:
1. فایل JSON جدید در `lib/dictionaries/` بسازید
2. زبان را به `lib/i18n-config.ts` اضافه کنید:
```typescript
export const i18n = {
  defaultLocale: "fa",
  locales: ["en", "fa", "new-lang"], // زبان جدید
}
```

---

## اضافه کردن صفحه جدید

### مراحل:

1. **ساخت فایل صفحه** در `app/[lang]/`:
```typescript
// app/[lang]/new-page/page.tsx
import { getDictionary, type Locale } from "@/lib/i18n"
import { AppShell } from "@/components/app-shell"

export default async function NewPage({
  params,
}: {
  params: Promise<{ lang: Locale }>
}) {
  const { lang } = await params
  const dict = await getDictionary(lang)

  return (
    <AppShell lang={lang} dict={dict}>
      <div>
        <h1>صفحه جدید</h1>
      </div>
    </AppShell>
  )
}
```

2. **اضافه کردن به Navigation** (در صورت نیاز):
   - فایل `components/app-shell.tsx` را ویرایش کنید
   - آیتم منو را به `menuItems` اضافه کنید

3. **اضافه کردن Route**:
   - Next.js به صورت خودکار route را از ساختار فایل ایجاد می‌کند
   - مثلاً: `app/[lang]/new-page/page.tsx` → `/[lang]/new-page`

---

## Middleware

فایل `middleware.ts` برای مدیریت routing چندزبانه استفاده می‌شود:

- بررسی وجود locale در URL
- Redirect به locale پیش‌فرض در صورت نبودن
- بررسی cookie و header برای تشخیص زبان کاربر

---

## تست و Build

### Build برای Production:
```bash
npm run build
```

### بررسی خطاهای TypeScript:
```bash
npx tsc --noEmit
```

### نکات مهم:
- در `next.config.mjs` تنظیم `ignoreBuildErrors: true` فعال است
- برای Production بهتر است این تنظیم را غیرفعال کنید

---

## کامپوننت‌های مهم

### AppShell
کامپوننت اصلی که layout همه صفحات داخلی را فراهم می‌کند:
- Sidebar (دسکتاپ و موبایل)
- Header
- Navigation
- Language Switcher

### Landing Page
صفحه لندینگ اصلی با:
- Hero Section
- Features
- Courses Preview
- Footer

---

## مشکلات رایج

### مشکل: صفحه 404 می‌دهد
**راه‌حل**: مطمئن شوید URL با locale شروع می‌شود (`/fa/...` یا `/en/...`)

### مشکل: ترجمه‌ها نمایش داده نمی‌شوند
**راه‌حل**: بررسی کنید که کلید ترجمه در فایل JSON وجود دارد

### مشکل: Build خطا می‌دهد
**راه‌حل**: 
- TypeScript errors را بررسی کنید
- مطمئن شوید همه importها درست هستند

---

## نکات مهم برای توسعه

1. **همیشه از `await params` استفاده کنید** (Next.js 15+)
2. **برای Server Components از `getDictionary` استفاده کنید**
3. **برای Client Components از `"use client"` استفاده کنید**
4. **از کامپوننت‌های UI در `components/ui/` استفاده کنید**
5. **استایل‌ها با Tailwind CSS نوشته می‌شوند**

---

## تماس و پشتیبانی

برای سوالات و مشکلات:
- بررسی کنید آیا مشکل در این راهنما وجود دارد
- Issues را در repository بررسی کنید
- با تیم توسعه تماس بگیرید

---

**آخرین به‌روزرسانی**: دی ۱۴۰۳

