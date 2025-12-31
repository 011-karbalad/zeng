# 🚀 راهنمای سریع شروع - ZEnglish

## نصب و اجرا (۳ مرحله)

```bash
# 1. نصب وابستگی‌ها
npm install

# 2. اجرای پروژه
npm run dev

# 3. باز کردن مرورگر
# به آدرس http://localhost:3000 بروید
```

---

## ساختار اصلی

```
app/[lang]/          # تمام صفحات (fa یا en در URL)
components/          # کامپوننت‌های React
lib/dictionaries/    # فایل‌های ترجمه
middleware.ts        # مدیریت routing چندزبانه
```

---

## صفحات مهم

- `/fa` یا `/en` - صفحه اصلی
- `/fa/dashboard` - داشبورد
- `/fa/courses` - دوره‌ها
- `/fa/achievements` - دستاوردها
- `/fa/settings` - تنظیمات
- `/fa/level-test` - آزمون تعیین سطح

---

## دستورات اصلی

```bash
npm run dev      # اجرای توسعه
npm run build    # ساخت Production
npm start        # اجرای Production
```

---

## نکات مهم

✅ همیشه URL باید با `/fa/` یا `/en/` شروع شود  
✅ برای اضافه کردن صفحه جدید، در `app/[lang]/` فایل بسازید  
✅ فایل‌های ترجمه در `lib/dictionaries/` هستند  

---

**مستندات کامل**: [ADMIN_GUIDE.md](ADMIN_GUIDE.md)

