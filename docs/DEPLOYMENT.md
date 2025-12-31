# راهنمای Deploy - ZEnglish

این راهنما مراحل Deploy پروژه ZEnglish را توضیح می‌دهد.

---

## 🚀 Deploy در Vercel (پیشنهادی)

Vercel بهترین گزینه برای Deploy پروژه‌های Next.js است.

### مراحل:

1. **آماده‌سازی پروژه**:
   ```bash
   npm run build
   ```

2. **Deploy از طریق Dashboard**:
   - به [vercel.com](https://vercel.com) بروید
   - پروژه را Import کنید
   - تنظیمات را بررسی کنید
   - Deploy کنید

3. **Deploy از طریق CLI**:
   ```bash
   npm i -g vercel
   vercel
   ```

### متغیرهای محیطی (در صورت نیاز):
- هیچ متغیر محیطی خاصی نیاز نیست (فعلاً)

---

## 📦 Deploy به سرور اختصاصی

### پیش‌نیازها:
- Node.js 18+
- PM2 (برای مدیریت process)
- Nginx (برای reverse proxy)

### مراحل:

1. **نصب وابستگی‌ها**:
   ```bash
   npm install --production
   ```

2. **Build پروژه**:
   ```bash
   npm run build
   ```

3. **اجرای با PM2**:
   ```bash
   npm install -g pm2
   pm2 start npm --name "zenix" -- start
   pm2 save
   pm2 startup
   ```

4. **تنظیم Nginx**:
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;

       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

---

## 🔒 تنظیمات امنیتی

### SSL/TLS:
- استفاده از Let's Encrypt برای SSL
- یا استفاده از Cloudflare

### Environment Variables:
- اضافه کردن متغیرهای حساس به `.env.local`
- اضافه کردن به تنظیمات Deploy platform

---

## 📊 Monitoring

### Vercel:
- Analytics و Speed Insights به صورت خودکار فعال است

### PM2:
```bash
pm2 monit
pm2 logs
```

---

## 🔄 Update کردن

### Vercel:
- با هر push به main branch، auto-deploy انجام می‌شود

### سرور اختصاصی:
```bash
git pull
npm install
npm run build
pm2 restart zenix
```

---

## ⚠️ نکات مهم

1. **Build Errors**: بررسی کنید `next.config.mjs` تنظیمات درستی دارد
2. **Environment Variables**: مطمئن شوید همه متغیرها تنظیم شده‌اند
3. **Database** (در آینده): اگر database اضافه شد، connection string را تنظیم کنید
4. **Static Files**: فایل‌های static در `public/` به صورت خودکار serve می‌شوند

---

**آخرین به‌روزرسانی**: دی ۱۴۰۳

