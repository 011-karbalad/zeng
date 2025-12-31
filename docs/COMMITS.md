# تاریخچه کامیت‌ها - ZEnglish

این فایل شامل لیست کامیت‌های مهم پروژه است.

---

## کامیت اولیه - Initial Setup

### Commit: Initial commit

**تاریخ**: ۱۴۰۳/۱۰/۰۲

**توضیحات**: 
پروژه ZEnglish با Next.js 16 راه‌اندازی شد.

**تغییرات**:
- ✅ Setup Next.js 16 with TypeScript and Tailwind CSS 4
- ✅ Implement i18n support (Persian and English)
- ✅ Add middleware for locale routing
- ✅ Create landing page with modern UI
- ✅ Add dashboard with stats and progress
- ✅ Implement courses listing and detail pages
- ✅ Add achievements page with badges and medals
- ✅ Create settings page with user preferences
- ✅ Add profile page for user management
- ✅ Implement level test with assessment logic
- ✅ Add authentication page
- ✅ Fix Next.js 15+ compatibility (async params)
- ✅ Fix import issues and remove unused code
- ✅ Add comprehensive documentation

**فایل‌های اضافه شده**:
- `app/[lang]/achievements/page.tsx` - صفحه دستاوردها
- `app/[lang]/settings/page.tsx` - صفحه تنظیمات
- `middleware.ts` - Middleware برای i18n routing
- `docs/ADMIN_GUIDE.md` - راهنمای کامل مدیریت
- `docs/CHANGELOG.md` - لیست تغییرات
- `docs/DEPLOYMENT.md` - راهنمای Deploy
- `docs/QUICK_START.md` - راهنمای سریع
- `README.md` - مستندات اصلی

**فایل‌های تغییر یافته**:
- `app/[lang]/layout.tsx` - رفع مشکل params (Promise)
- `components/landing-page.tsx` - رفع مشکل import Link
- `app/[lang]/level-test/page.tsx` - تکمیل منطق آزمون

**فایل‌های حذف شده**:
- `proxy.ts` - جایگزین با middleware.ts

---

## نحوه استفاده

### برای کامیت کردن تغییرات:

```bash
# اضافه کردن تمام تغییرات
git add .

# کامیت با پیام توصیفی
git commit -m "توضیح تغییرات"

# Push به repository
git push origin main
```

### الگوی پیام کامیت:

```
type(scope): subject

body (optional)

footer (optional)
```

**انواع type**:
- `feat`: ویژگی جدید
- `fix`: رفع باگ
- `docs`: تغییرات مستندات
- `style`: تغییرات فرمت (کد)
- `refactor`: بازنویسی کد
- `test`: اضافه/تغییر تست
- `chore`: کارهای جانبی

**مثال**:
```
feat(achievements): Add achievements page with badges

- Add achievements listing page
- Implement progress tracking
- Add badge display with ns
```

---

**آخرین به‌روزرسانی**: ۱۴۰۳/۱۰/۰۲

