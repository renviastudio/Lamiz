# قهوه لمیز

فروشگاه و معرفی مجموعه قهوه لمیز: دانه، منو، شعبه‌ها، و سبد خرید. سایت راست‌به‌چپ است و با وزیرمتن خوانده می‌شود. این یک ویترین است، نه صندوق واقعی فروشگاه.

کد سایت داخل پوشهٔ `TAILWIND` است. دستورها را از همان‌جا اجرا کنید.

## چه کار می‌کند

خانه با تصویر شعبه شروع می‌شود و از آنجا به دانه، منو، شعبه‌ها، نوشیدنی فصل و همکاری‌ها می‌رسد. بقیهٔ سایت این صفحه‌هاست:

| صفحه | نقش |
| --- | --- |
| `pages/shop.html` | فروشگاه: ترکیبی، تک‌خاستگاه، دیکف، ترک |
| `pages/product.html` | جزئیات یک دانه: وزن، طعم، قیمت |
| `pages/cart.html` | سبد |
| `pages/menu.html` | منوی کافه |
| `pages/branches.html` | شعبه‌ها |
| `pages/about.html` | دربارهٔ مجموعه |
| `pages/articles.html` و `pages/article.html` | مجله |
| `pages/little-barista.html` | باریستای کوچک |
| `pages/snapp.html` | سفارش از اسنپ‌فود |
| `pages/account.html` | حساب |
| `pages/tracking.html` | پیگیری سفارش |
| `pages/contact.html` | تماس |
| `pages/faq.html` | پرسش‌های متداول |
| `pages/employment.html` | درخواست همکاری |
| `pages/feedback.html` | انتقاد و پیشنهاد |
| `pages/privacy.html` و `pages/refund.html` | مقررات و مرجوعی |

سبد، سفارش و حساب در `localStorage` همین مرورگر ذخیره می‌شوند. پرداختی انجام نمی‌شود و فرمی به سرور نمی‌رود.

کاتالوگ در `TAILWIND/assets/js/data.js` است. سرصفحه، پاصفحه و منطق سبد در `TAILWIND/assets/js/site.js` ساخته می‌شوند، تا هر صفحه خودش هدر را تکرار نکند.

## اجرا

`TAILWIND/index.html` را باز کنید. استایل از قبل داخل `assets/css/output.css` هست.

اگر بین صفحه‌ها لینک نسبی خواستید درست کار کند، از داخل `TAILWIND` سرور بگیرید:

```bash
cd TAILWIND
python3 -m http.server 8930
```

بازسازی Tailwind:

```bash
cd TAILWIND
npm install
npm run build
```

`npm run dev` همان خروجی را با هر تغییر دوباره می‌سازد.

## ساختار

```
TAILWIND/index.html              خانه
TAILWIND/pages/                  بقیهٔ صفحه‌ها
TAILWIND/assets/css/input.css    منبع Tailwind، رنگ لمیز و فونت
TAILWIND/assets/css/output.css   استایل ساخته‌شده
TAILWIND/assets/js/data.js       محصولات، منو، شعبه‌ها، مقاله‌ها
TAILWIND/assets/js/site.js       هدر، سبد، حساب، سفارش
TAILWIND/assets/images/          عکس‌ها
```

## نکته

قیمت‌ها و موجودی نمونهٔ همین پروژه هستند. با پاک کردن دادهٔ سایت، سبد و حساب هم پاک می‌شوند.
