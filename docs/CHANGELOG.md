# Changelog

تمام تغییرات مهم این پروژه در این فایل مستند می‌شوند.

فرمت بر اساس [Keep a Changelog](https://keepachangelog.com/fa/1.0.0/) است.

---

## [0.1.0] - ۱۴۰۳/۱۰/۰۲

### اضافه شده (Added)
- ✅ ساختار اولیه پروژه Next.js 16
- ✅ پشتیبانی از چندزبانه (i18n) با زبان‌های فارسی و انگلیسی
- ✅ صفحه Landing Page با طراحی مدرن
- ✅ صفحه Dashboard با آمار و پیشرفت
- ✅ صفحه Courses با لیست دوره‌ها
- ✅ صفحه جزئیات دوره (Course Detail)
- ✅ صفحه Profile برای مدیریت پروفایل کاربر
- ✅ صفحه Achievements با نمایش دستاوردها و مدال‌ها
- ✅ صفحه Settings با تنظیمات کامل کاربر
- ✅ صفحه Level Test با آزمون تعیین سطح
- ✅ صفحه Auth برای ورود و ثبت‌نام
- ✅ Middleware برای مدیریت routing چندزبانه
- ✅ AppShell با Sidebar و Header
- ✅ Language Switcher برای تعویض زبان
- ✅ کامپوننت‌های UI با Radix UI
- ✅ سیستم طراحی با Tailwind CSS 4

### اصلاح شده (Fixed)
- 🔧 رفع مشکل import Link در `landing-page.tsx` (از `next` به `next/link`)
- 🔧 تبدیل `proxy.ts` به `middleware.ts` برای سازگاری با Next.js
- 🔧 اضافه کردن `return NextResponse.next()` در middleware
- 🔧 رفع مشکل params در `app/[lang]/layout.tsx` (تبدیل به Promise)
- 🔧 رفع مشکل params در `generateMetadata` (تبدیل به Promise)
- 🔧 تکمیل صفحه Level Test با منطق کامل آزمون و نتیجه

### حذف شده (Removed)
- 🗑️ فایل `proxy.ts` (جایگزین با `middleware.ts`)
- 🗑️ فونت‌های استفاده نشده در `app/layout.tsx`

### بهبود یافته (Improved)
- ⚡ بهینه‌سازی ساختار routing
- ⚡ بهبود UX در صفحات مختلف
- ⚡ بهبود responsive design
- ⚡ بهبود accessibility

---

## جزئیات تغییرات فنی

### تغییرات مهم در کد:

#### 1. Middleware
- تبدیل `proxy.ts` به `middleware.ts`
- استفاده از `export function middleware` به جای `export function proxy`
- اضافه کردن `return NextResponse.next()` برای ادامه request

#### 2. Next.js 15+ Compatibility
- تبدیل همه `params` به `Promise<{ lang: Locale }>`
- استفاده از `await params` در تمام Server Components
- به‌روزرسانی `generateMetadata` برای سازگاری با Next.js 15+

#### 3. ساخت صفحات جدید
- صفحه Achievements با نمایش دستاوردها
- صفحه Settings با تنظیمات کامل
- تکمیل صفحه Level Test

#### 4. بهبود کد
- رفع مشکل import در `landing-page.tsx`
- حذف کدهای استفاده نشده
- بهبود ساختار کامپوننت‌ها

---

## دستورالعمل‌های Migration

اگر از نسخه قبلی پروژه استفاده می‌کردید:

1. **Middleware**: مطمئن شوید `proxy.ts` حذف شده و `middleware.ts` موجود است
2. **Params**: همه `params` باید به صورت Promise استفاده شوند
3. **Imports**: بررسی کنید تمام importها درست باشند

---

**تاریخ انتشار**: ۱۴۰۳/۱۰/۰۲

