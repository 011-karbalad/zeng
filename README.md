# 🎓 ZEnglish (Zenix) - پلتفرم آموزش زبان انگلیسی

<p align="center">
  <img src="public/icon.svg" alt="Zenix Logo" width="100"/>
</p>

<p align="center">
  آخرین ایستگاه، قبل از پرواز ✈️
</p>

---

## 📖 درباره پروژه

**ZEnglish (Zenix)** یک پلتفرم جامع آموزش زبان انگلیسی است که با آخرین تکنولوژی‌های وب توسعه یافته است. این پروژه شامل سیستم مدیریت یادگیری (LMS)، دوره‌های تعاملی، آزمون تعیین سطح و سیستم دستاوردها می‌باشد.

### ✨ ویژگی‌ها

- 🌍 **چندزبانه**: پشتیبانی کامل از فارسی و انگلیسی
- 📱 **Responsive**: طراحی ریسپانسیو برای تمام دستگاه‌ها
- 🎨 **UI مدرن**: رابط کاربری زیبا و کاربرپسند
- ⚡ **سریع**: بهینه‌سازی شده با Next.js 16
- 🎯 **تعاملی**: دوره‌ها و بازی‌های تعاملی
- 📊 **آمار و گزارش**: نمایش پیشرفت و دستاوردها

---

## 🚀 شروع سریع

### پیش‌نیازها

- Node.js 18 یا بالاتر
- npm، pnpm یا yarn

### نصب

```bash
# Clone کردن پروژه
git clone <repository-url>
cd zen

# نصب وابستگی‌ها
npm install

# اجرای پروژه در حالت توسعه
npm run dev
```

پروژه در آدرس [http://localhost:3000](http://localhost:3000) در دسترس خواهد بود.

---

## 📁 ساختار پروژه

```
zen/
├── app/                 # Next.js App Router
│   ├── [lang]/         # صفحات با پشتیبانی چندزبانه
│   └── ...
├── components/         # کامپوننت‌های React
│   ├── ui/            # کامپوننت‌های UI
│   └── ...
├── lib/               # توابع و ابزارها
│   ├── dictionaries/  # فایل‌های ترجمه
│   └── ...
├── middleware.ts      # Middleware برای i18n routing
└── ...
```

برای جزئیات بیشتر، [راهنمای مدیریت](docs/ADMIN_GUIDE.md) را مطالعه کنید.

---

## 🛠️ تکنولوژی‌ها

- **Framework**: Next.js 16.0.10
- **UI Library**: React 19.2.0
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **UI Components**: Radix UI
- **Icons**: Lucide React
- **Forms**: React Hook Form + Zod

---

## 📄 صفحات

- 🏠 **Landing Page**: صفحه اصلی و معرفی
- 📊 **Dashboard**: داشبورد کاربر با آمار
- 📚 **Courses**: لیست دوره‌ها و جزئیات
- 🏆 **Achievements**: دستاوردها و مدال‌ها
- 👤 **Profile**: پروفایل کاربر
- ⚙️ **Settings**: تنظیمات کاربر
- 📝 **Level Test**: آزمون تعیین سطح
- 🔐 **Auth**: ورود و ثبت‌نام

---

## 🌐 چندزبانه (i18n)

پروژه از سیستم چندزبانه پشتیبانی می‌کند:

- **فارسی (fa)** - زبان پیش‌فرض
- **انگلیسی (en)**

فایل‌های ترجمه در `lib/dictionaries/` قرار دارند.

---

## 📜 دستورات

```bash
# توسعه
npm run dev

# ساخت Production
npm run build

# اجرای Production
npm start

# بررسی کد
npm run lint
```

---

## 📚 مستندات

- [راهنمای مدیریت](docs/ADMIN_GUIDE.md) - راهنمای کامل برای مدیران
- [تغییرات](docs/CHANGELOG.md) - لیست تغییرات پروژه

---

## 🤝 مشارکت

برای مشارکت در پروژه:

1. Fork کنید
2. Branch جدید بسازید (`git checkout -b feature/AmazingFeature`)
3. تغییرات را Commit کنید (`git commit -m 'Add some AmazingFeature'`)
4. Push کنید (`git push origin feature/AmazingFeature`)
5. Pull Request باز کنید

---

## 📝 License

این پروژه تحت [MIT License](LICENSE) منتشر شده است.

---

## 👥 تیم توسعه

توسعه‌یافته با ❤️ توسط تیم Zenix

---

## 📞 تماس

برای سوالات و پشتیبانی:
- 📧 Email: support@zenix.ir
- 🌐 Website: [www.zenix.ir](https://www.zenix.ir)

---

**آخرین به‌روزرسانی**: دی ۱۴۰۳

