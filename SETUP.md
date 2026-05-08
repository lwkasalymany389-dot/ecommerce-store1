# تعليمات الإعداد | Setup Instructions

## 🚀 المتطلبات | Requirements

### Backend (Laravel)
- PHP 8.1 or higher
- Composer
- MySQL 5.7+ or MariaDB 10.3+
- WampServer or similar local server

### Frontend (React)
- Node.js 16+ or higher
- npm or yarn

## 📦 خطوات الإعداد | Setup Steps

### 1. إنشاء قاعدة البيانات | Create Database

```sql
-- افتح phpMyAdmin وأنشئ قاعدة بيانات جديدة
CREATE DATABASE ecommerce_store CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 2. إعداد الـ Backend | Backend Setup

```bash
# انتقل إلى مجلد backend
cd backend

# أنسخ ملف البيئة
cp .env.example .env

# عدل إعدادات قاعدة البيانات في ملف .env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=ecommerce_store
DB_USERNAME=root
DB_PASSWORD=your_password

# ثبت Composer packages
composer install

# أنشئ مفتاح التطبيق
php artisan key:generate

# شغل migrations
php artisan migrate

# شغل seeders (اختياري - لإضافة بيانات تجريبية)
php artisan db:seed

# شغل السيرفر
php artisan serve
```

الـ Backend سيعمل على: `http://localhost:8000`

### 3. إعداد الـ Frontend | Frontend Setup

```bash
# انتقل إلى مجلد frontend
cd frontend

# ثبت npm packages
npm install

# شغل development server
npm run dev
```

الـ Frontend سيعمل على: `http://localhost:3000`

## 🔧 المتغيرات البيئية | Environment Variables

### Backend (.env)
```
APP_NAME="E-Commerce Store"
APP_ENV=local
APP_KEY=base64:your_key_here
APP_DEBUG=true
APP_URL=http://localhost:8000

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=ecommerce_store
DB_USERNAME=root
DB_PASSWORD=

JWT_SECRET=your_jwt_secret_here
```

### Frontend (.env.local)
```
VITE_API_URL=http://localhost:8000/api/v1
```

## 🌐 الوصول | Access

- **الموقع الرئيسي**: http://localhost:3000
- **API Backend**: http://localhost:8000/api/v1
- **لوحة الإدارة**: http://localhost:3000/admin
- **phpMyAdmin**: http://localhost/phpmyadmin

## 👤 بيانات الدخول الافتراضية | Default Credentials

### Admin User
- **Email**: admin@ecommerce.com
- **Password**: admin123

## 📝 أوامر مفيدة | Useful Commands

### Backend
```bash
# إنشاء migration
php artisan make:migration create_table_name

# إنشاء model
php artisan make:model ModelName

# إنشاء controller
php artisan make:controller ControllerName

# إنشاء seeder
php artisan make:seeder SeederName

# مسح cache
php artisan cache:clear
php artisan config:clear
php artisan route:clear

# تشغيل tests
php artisan test
```

### Frontend
```bash
# build للإنتاج
npm run build

# معاينة الإنتاج
npm run preview

# تشغيل tests
npm run test

# تشغيل linting
npm run lint
```

## 🐛 استكشاف الأخطاء | Troubleshooting

### مشاكل CORS
تأكد من إعدادات CORS في `backend/config/cors.php`:
```php
'allowed_origins' => [
    'http://localhost:3000',
    'http://127.0.0.1:3000',
],
```

### مشاكل الصلاحيات (Linux/Mac)
```bash
chmod -R 755 storage
chmod -R 755 bootstrap/cache
```

### إعادة تعيين قاعدة البيانات
```bash
php artisan migrate:fresh --seed
```

## 📚 API Endpoints

### Authentication
- `POST /api/v1/auth/register` - تسجيل مستخدم جديد
- `POST /api/v1/auth/login` - تسجيل الدخول
- `POST /api/v1/auth/logout` - تسجيل الخروج
- `GET /api/v1/auth/profile` - الملف الشخصي

### Products
- `GET /api/v1/products` - قائمة المنتجات
- `GET /api/v1/products/{slug}` - تفاصيل منتج
- `GET /api/v1/products/featured` - منتجات مميزة
- `GET /api/v1/products/search` - بحث

### Cart
- `GET /api/v1/cart` - عرض السلة
- `POST /api/v1/cart/add` - إضافة للسلة
- `PUT /api/v1/cart/{id}` - تحديث كمية
- `DELETE /api/v1/cart/{id}` - حذف من السلة

### Orders
- `GET /api/v1/orders` - قائمة الطلبات
- `POST /api/v1/orders` - إنشاء طلب
- `GET /api/v1/orders/{orderNumber}` - تفاصيل طلب

## 🆘 الدعم | Support

للمساعدة أو الإبلاغ عن مشاكل:
- افتح issue على GitHub
- راسلنا على: support@ecommerce.com

---

## 📦 Project Structure

```
ecommerce-store1/
├── backend/                    # Laravel API
│   ├── app/
│   │   ├── Http/
│   │   │   └── Controllers/
│   │   │       └── Api/       # API Controllers
│   │   ├── Models/            # Eloquent Models
│   │   └── ...
│   ├── config/                # Configuration
│   ├── database/
│   │   ├── migrations/        # Database migrations
│   │   └── seeders/           # Database seeders
│   ├── routes/
│   │   └── api.php            # API routes
│   └── ...
├── frontend/                   # React Application
│   ├── src/
│   │   ├── components/        # React components
│   │   ├── pages/            # Page components
│   │   ├── hooks/            # Custom hooks
│   │   ├── store/            # Zustand stores
│   │   ├── services/         # API services
│   │   └── ...
│   ├── public/               # Static assets
│   └── ...
└── README.md                 # Documentation
```

## 🎯 Features

### Frontend
- ⚛️ React 18 with Vite
- 🎨 Tailwind CSS with Dark Mode
- 🌍 i18n (Arabic & English)
- 🔄 RTL/LTR support
- 📱 Responsive design
- 🛒 Shopping cart
- ❤️ Wishlist
- 🔍 Search & filters
- 🌓 Dark/Light mode toggle

### Backend
- 🚀 Laravel 10+ API
- 🔐 JWT Authentication
- 📦 RESTful API
- 🗄️ MySQL Database
- 🖼️ Image upload support
- 📊 Admin dashboard
- 🛡️ Middleware protection

## 📄 License

MIT License - Open source project for educational and commercial use.
