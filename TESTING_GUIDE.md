# 🧪 دليل الاختبار | Testing Guide

## اختبار Backend API | Backend API Testing

### 1. اختبار الاتصال بالسيرفر | Server Connection Test

```bash
# افتح terminal وانتقل إلى مجلد backend
cd c:\wamp64\www\ecommerce-store1\backend

# تشغيل السيرفر
php artisan serve

# افتح المتصفح على:
http://localhost:8000
```

### 2. اختبار API Endpoints | API Endpoints Test

#### اختبار قائمة المنتجات | Products List
```bash
curl http://localhost:8000/api/v1/products
```

#### اختبار تسجيل الدخول | Login Test
```bash
curl -X POST http://localhost:8000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d "{
    \"email\": \"admin@ecommerce.com\",
    \"password\": \"admin123\"
  }"
```

#### اختبار تسجيل مستخدم جديد | Register Test
```bash
curl -X POST http://localhost:8000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d "{
    \"name\": \"Test User\",
    \"email\": \"test@example.com\",
    \"password\": \"password123\",
    \"password_confirmation\": \"password123\"
  }"
```

#### اختبار الفئات | Categories Test
```bash
curl http://localhost:8000/api/v1/categories
```

#### اختبار المنتجات المميزة | Featured Products Test
```bash
curl http://localhost:8000/api/v1/products/featured
```

### 3. اختبار مع JWT Authentication | JWT Auth Test

```bash
# 1. تسجيل الدخول للحصول على token
TOKEN=$(curl -X POST http://localhost:8000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d "{
    \"email\": \"admin@ecommerce.com\",
    \"password\": \"admin123\"
  }" | jq -r '.data.token')

# 2. استخدام token للوصول إلى routes محمية
curl http://localhost:8000/api/v1/auth/profile \
  -H "Authorization: Bearer $TOKEN"
```

## اختبار Frontend | Frontend Testing

### 1. تشغيل Frontend | Run Frontend

```bash
# افتح terminal جديد وانتقل إلى مجلد frontend
cd c:\wamp64\www\ecommerce-store1\frontend

# تشغيل development server
npm run dev
```

الـ Frontend سيعمل على: `http://localhost:3000`

### 2. اختبار الصفحات | Pages Testing

#### اختبار الصفحة الرئيسية | Home Page Test
- افتح: http://localhost:3000
- تأكد من عرض المنتجات
- تأكد من عرض الفئات
- تأكد من عمل زر تبديل اللغة
- تأكد من عمل Dark Mode

#### اختبار صفحة المنتجات | Products Page Test
- افتح: http://localhost:3000/products
- تأكد من عرض المنتجات
- تأكد من عمل الفلترة
- تأكد من عمل الترتيب

#### اختبار صفحة تسجيل الدخول | Login Page Test
- افتح: http://localhost:3000/login
- أدخل: admin@ecommerce.com / admin123
- تأكد من تسجيل الدخول بنجاح

#### اختبار صفحة التسجيل | Register Page Test
- افتح: http://localhost:3000/register
- املأ النموذج
- تأكد من التسجيل بنجاح

#### اختبار السلة | Cart Test
- أضف منتج للسلة
- افتح: http://localhost:3000/cart
- تأكد من عرض المنتجات في السلة
- غيّر الكمية
- احذف منتج

#### اختبار المفضلة | Wishlist Test
- أضف منتج للمفضلة
- افتح: http://localhost:3000/wishlist
- تأكد من عرض المنتجات في المفضلة

#### اختبار الطلبات | Orders Test
- أنشئ طلب جديد
- افتح: http://localhost:3000/orders
- تأكد من عرض الطلبات

### 3. اختبار لوحة الإدارة | Admin Dashboard Test

```bash
# 1. سجل الدخول كـ admin
Email: admin@ecommerce.com
Password: admin123

# 2. افتح لوحة الإدارة
http://localhost:3000/admin
```

#### اختبار Dashboard
- تأكد من عرض الإحصائيات
- تأكد من عرض الطلبات الأخيرة
- تأكد من عرض المنتجات الأكثر مبيعاً

#### اختبار إدارة المنتجات
- انتقل إلى: http://localhost:3000/admin/products
- تأكد من عرض المنتجات
- تأكد من وجود زر إضافة منتج

#### اختبار إدارة الطلبات
- انتقل إلى: http://localhost:3000/admin/orders
- تأكد من عرض الطلبات
- تأكد من إمكانية عرض تفاصيل الطلب

## اختبار i18n | i18n Testing

### اختبار اللغة العربية | Arabic Language Test
```bash
# 1. افتح الموقع
http://localhost:3000

# 2. اضغط على زر تبديل اللغة (AR)
# 3. تأكد من:
- تغيير النصوص إلى العربية
- تغيير اتجاه الصفحة إلى RTL
- عمل جميع الروابط
```

### اختبار اللغة الإنجليزية | English Language Test
```bash
# 1. افتح الموقع
http://localhost:3000

# 2. اضغط على زر تبديل اللغة (EN)
# 3. تأكد من:
- تغيير النصوص إلى الإنجليزية
- تغيير اتجاه الصفحة إلى LTR
- عمل جميع الروابط
```

## اختبار Dark Mode | Dark Mode Testing

```bash
# 1. افتح الموقع
http://localhost:3000

# 2. اضغط على زر Dark Mode (🌙)
# 3. تأكد من:
- تغيير الألوان إلى الوضع الداكن
- قراءة النصوص بوضوح
- عمل جميع العناصر
```

## اختبار Responsive Design | Responsive Design Test

### اختبار Mobile View
```bash
# 1. افتح Developer Tools (F12)
# 2. اختر Mobile View
# 3. تأكد من:
- عرض الموقع بشكل صحيح
- عمل القائمة المتنقلة
- سهولة الاستخدام
```

### اختبار Tablet View
```bash
# 1. افتح Developer Tools (F12)
# 2. اختر Tablet View
# 3. تأكد من:
- عرض الموقع بشكل صحيح
- عمل جميع العناصر
```

## اختبار الأداء | Performance Testing

### اختبار سرعة التحميل | Loading Speed Test
```bash
# 1. افتح الموقع
http://localhost:3000

# 2. افتح Developer Tools (F12)
# 3. اختر Network Tab
# 4. تأكد من:
- سرعة تحميل الصور
- سرعة تحميل الـ scripts
- سرعة تحميل الـ styles
```

## قائمة التحقق | Checklist

### Backend
- [ ] السيرفر يعمل على port 8000
- [ ] API root يعمل
- [ ] تسجيل الدخول يعمل
- [ ] تسجيل المستخدم يعمل
- [ ] قائمة المنتجات تعمل
- [ ] الفئات تعمل
- [ ] JWT Authentication يعمل

### Frontend
- [ ] السيرفر يعمل على port 3000
- [ ] الصفحة الرئيسية تعمل
- [ ] صفحة المنتجات تعمل
- [ ] تسجيل الدخول يعمل
- [ ] التسجيل يعمل
- [ ] السلة تعمل
- [ ] المفضلة تعمل
- [ ] الطلبات تعمل
- [ ] لوحة الإدارة تعمل

### UI/UX
- [ ] تبديل اللغة يعمل
- [ ] Dark Mode يعمل
- [ ] RTL/LTR يعمل
- [ ] Responsive Design يعمل
- [ ] Toast Notifications تعمل

## حل المشاكل الشائعة | Common Issues

### خطأ CORS
```
الحل: تأكد من إعدادات CORS في backend/config/cors.php
```

### خطأ JWT Token
```
الحل: تأكد من وجود JWT_SECRET في .env
```

### خطأ Database Connection
```
الحل: تأكد من إعدادات DB في .env
```

### خطأ 404
```
الحل: تأكد من تشغيل السيرفر على المنفذ الصحيح
```

## التقرير النهائي | Final Report

بعد إكمال جميع الاختبارات، قم بتسجيل النتائج:

- ✅ Backend: يعمل بنجاح
- ✅ Frontend: يعمل بنجاح
- ✅ i18n: يعمل بنجاح
- ✅ Dark Mode: يعمل بنجاح
- ✅ Responsive: يعمل بنجاح

---

**تاريخ الاختبار**: ________________  
**المختبر**: ________________  
**النتيجة**: ________________
