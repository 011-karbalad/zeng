# Authentication Service Architecture

این سرویس برای مدیریت ثبت‌نام و احراز هویت طراحی شده است. در حال حاضر از mock implementation استفاده می‌کند و به راحتی قابل تبدیل به API واقعی است.

## ساختار فایل‌ها

```
lib/services/auth/
├── types.ts                    # Type definitions برای request/response
├── mock-auth.service.ts        # پیاده‌سازی mock (فعلی)
├── auth.service.ts            # Interface اصلی (از mock استفاده می‌کند)
├── api-auth.service.example.ts # Template برای API واقعی
└── README.md                   # این فایل
```
```
نحوه Migration به API واقعی
وقتی API و دیتابیس آماده شد:
کپی کردن template:
   cp lib/services/auth/api-auth.service.example.ts lib/services/auth/api-auth.service.ts
تغییر import در auth.service.ts:
   // از این:   import { mockSendOTP, ... } from './mock-auth.service'      // به این:   import { apiSendOTP, ... } from './api-auth.service'
تغییر توابع در auth.service.ts:
   // فقط return statement را تغییر دهید   return apiSendOTP(request) // به جای mockSendOTP(request)
اضافه کردن environment variable:
   NEXT_PUBLIC_API_URL=https://api.zenix.ir
```

## نحوه Migration به API واقعی

### مرحله 1: ایجاد سرویس API واقعی

1. فایل `api-auth.service.example.ts` را کپی کنید:
   ```bash
   cp lib/services/auth/api-auth.service.example.ts lib/services/auth/api-auth.service.ts
   ```

2. در فایل `api-auth.service.ts`:
   - `API_BASE_URL` را با آدرس backend خود جایگزین کنید
   - منطق fetch/axios را مطابق API خود پیاده‌سازی کنید
   - Error handling را کامل کنید

### مرحله 2: تغییر auth.service.ts

در فایل `lib/services/auth/auth.service.ts`، import ها را تغییر دهید:

```typescript
// قبل (mock):
import { mockSendOTP, mockVerifyOTP, mockRegisterUser } from './mock-auth.service'

// بعد (API واقعی):
import { apiSendOTP, apiVerifyOTP, apiRegisterUser } from './api-auth.service'
```

و توابع را تغییر دهید:

```typescript
// قبل:
export async function sendOTP(request: SendOTPRequest): Promise<SendOTPResponse> {
  return mockSendOTP(request)
}

// بعد:
export async function sendOTP(request: SendOTPRequest): Promise<SendOTPResponse> {
  return apiSendOTP(request)
}
```

### مرحله 3: Environment Variables

در فایل `.env.local` خود اضافه کنید:

```env
NEXT_PUBLIC_API_URL=https://api.zenix.ir
```

### مرحله 4: تست

- مطمئن شوید که تمام endpoint ها درست کار می‌کنند
- Error handling را تست کنید
- Type safety را بررسی کنید

## استفاده در کامپوننت‌ها

کامپوننت‌ها از hook `useRegister` استفاده می‌کنند که خودش از `auth.service` استفاده می‌کند. بنابراین نیازی به تغییر در کامپوننت‌ها نیست.

```typescript
import { useRegister } from '@/hooks/use-register'

const { handleSendOTP, handleVerifyOTP, handleCompleteRegistration } = useRegister(lang)
```

## Type Safety

تمام types در `types.ts` تعریف شده‌اند. هنگام اتصال به API واقعی، مطمئن شوید که response های API با این types سازگار هستند.

## نکات مهم

1. **Phone Format**: شماره تلفن همیشه با فرمت `+989XXXXXXXXX` ذخیره می‌شود
2. **Error Handling**: تمام errors از طریق response.success مدیریت می‌شوند
3. **Token Storage**: در hook `useRegister`، token را می‌توانید در localStorage یا cookies ذخیره کنید
4. **Validation**: Validation در hook انجام می‌شود، اما backend هم باید validate کند

## مثال API Endpoints

Backend شما باید این endpoint ها را داشته باشد:

- `POST /auth/send-otp` - ارسال کد تأیید
- `POST /auth/verify-otp` - تأیید کد
- `POST /auth/register` - ثبت‌نام کاربر

## پشتیبانی

اگر سوالی دارید یا مشکلی پیش آمد، با تیم توسعه تماس بگیرید.

