<?php
require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Models\Product;
use App\Models\Category;

echo "Starting product seeding...\n";

// Get categories
$electronicsCategory = Category::where('slug', 'electronics')->first();
$clothingCategory = Category::where('slug', 'clothing')->first();
$homeCategory = Category::where('slug', 'home-garden')->first();
$sportsCategory = Category::where('slug', 'sports')->first();
$booksCategory = Category::where('slug', 'books')->first();

if (!$electronicsCategory || !$clothingCategory || !$homeCategory) {
    echo "Error: Categories not found. Please run CategorySeeder first.\n";
    exit(1);
}

$products = [
    [
        'category_id' => $electronicsCategory->id,
        'name_en' => 'Wireless Bluetooth Headphones',
        'name_ar' => 'سماعات بلوتوث لاسلكية',
        'description_en' => 'High-quality wireless headphones with noise cancellation and long battery life.',
        'description_ar' => 'سماعات لاسلكية عالية الجودة مع إلغاء الضوضاء وعمر بطارية طويل.',
        'slug' => 'wireless-bluetooth-headphones',
        'sku' => 'WBH-001',
        'brand' => 'TechSound',
        'price' => 149.99,
        'compare_price' => 199.99,
        'quantity' => 50,
        'featured' => true,
        'rating' => 4.5,
        'reviews_count' => 120,
        'status' => 'active',
    ],
    [
        'category_id' => $electronicsCategory->id,
        'name_en' => 'Smart Watch Pro',
        'name_ar' => 'ساعة ذكية احترافية',
        'description_en' => 'Advanced smartwatch with health monitoring, GPS, and 7-day battery life.',
        'description_ar' => 'ساعة ذكية متطورة مع مراقبة الصحة ونظام تحديد المواقع وعمر بطارية 7 أيام.',
        'slug' => 'smart-watch-pro',
        'sku' => 'SWP-002',
        'brand' => 'TechFit',
        'price' => 299.99,
        'quantity' => 30,
        'featured' => true,
        'rating' => 4.8,
        'reviews_count' => 85,
        'status' => 'active',
    ],
    [
        'category_id' => $clothingCategory->id,
        'name_en' => 'Premium Cotton T-Shirt',
        'name_ar' => 'تيشيرت قطني ممتاز',
        'description_en' => 'Comfortable 100% cotton t-shirt available in multiple colors.',
        'description_ar' => 'تيشيرت قطني مريح بنسبة 100% متوفر بألوان متعددة.',
        'slug' => 'premium-cotton-tshirt',
        'sku' => 'PCT-003',
        'brand' => 'ComfortWear',
        'price' => 29.99,
        'quantity' => 100,
        'featured' => false,
        'rating' => 4.2,
        'reviews_count' => 200,
        'status' => 'active',
    ],
    [
        'category_id' => $homeCategory->id,
        'name_en' => 'Modern Desk Lamp',
        'name_ar' => 'مصباح مكتب حديث',
        'description_en' => 'LED desk lamp with adjustable brightness and USB charging port.',
        'description_ar' => 'مصباح مكتب LED مع سطوع قابل للتعديل ومنفذ شحن USB.',
        'slug' => 'modern-desk-lamp',
        'sku' => 'MDL-004',
        'brand' => 'HomeGlow',
        'price' => 49.99,
        'compare_price' => 69.99,
        'quantity' => 75,
        'featured' => true,
        'rating' => 4.6,
        'reviews_count' => 45,
        'status' => 'active',
    ],
    [
        'category_id' => $clothingCategory->id,
        'name_en' => 'Running Shoes',
        'name_ar' => 'حذاء رياضي للجري',
        'description_en' => 'Lightweight running shoes with cushioned sole for maximum comfort.',
        'description_ar' => 'حذاء رياضي خفيف الوزن بنعل مبطن لراحة قصوى.',
        'slug' => 'running-shoes',
        'sku' => 'RS-005',
        'brand' => 'SpeedRun',
        'price' => 89.99,
        'quantity' => 60,
        'featured' => true,
        'rating' => 4.7,
        'reviews_count' => 150,
        'status' => 'active',
    ],
    [
        'category_id' => $electronicsCategory->id,
        'name_en' => 'Laptop Stand',
        'name_ar' => 'حامل لابتوب',
        'description_en' => 'Ergonomic laptop stand for better posture and cooling.',
        'description_ar' => 'حامل لابتوب مريح لتحسين الوضعية وتبريد اللابتوب.',
        'slug' => 'laptop-stand',
        'sku' => 'LS-006',
        'brand' => 'DeskPro',
        'price' => 39.99,
        'quantity' => 80,
        'featured' => false,
        'rating' => 4.3,
        'reviews_count' => 60,
        'status' => 'active',
    ],
    [
        'category_id' => $electronicsCategory->id,
        'name_en' => 'Wireless Mouse',
        'name_ar' => 'ماوس لاسلكي',
        'description_en' => 'Precision wireless mouse with ergonomic design.',
        'description_ar' => 'ماوس لاسلكي بدقة عالية وتصميم مريح.',
        'slug' => 'wireless-mouse',
        'sku' => 'WM-007',
        'brand' => 'TechSound',
        'price' => 24.99,
        'quantity' => 120,
        'featured' => false,
        'rating' => 4.1,
        'reviews_count' => 90,
        'status' => 'active',
    ],
    [
        'category_id' => $electronicsCategory->id,
        'name_en' => 'Gaming Keyboard',
        'name_ar' => 'لوحة مفاتيح للألعاب',
        'description_en' => 'Mechanical gaming keyboard with RGB lighting.',
        'description_ar' => 'لوحة مفاتيح ميكانيكية للألعاب مع إضاءة RGB.',
        'slug' => 'gaming-keyboard',
        'sku' => 'GK-008',
        'brand' => 'GameGear',
        'price' => 79.99,
        'compare_price' => 99.99,
        'quantity' => 40,
        'featured' => true,
        'rating' => 4.7,
        'reviews_count' => 110,
        'status' => 'active',
    ],
    [
        'category_id' => $sportsCategory->id,
        'name_en' => 'Yoga Mat',
        'name_ar' => 'حصيرة يوغا',
        'description_en' => 'Non-slip yoga mat with cushioned surface.',
        'description_ar' => 'حصيرة يوغا مانعة للانزلاق بسطح مبطن.',
        'slug' => 'yoga-mat',
        'sku' => 'YM-009',
        'brand' => 'FitLife',
        'price' => 34.99,
        'quantity' => 90,
        'featured' => false,
        'rating' => 4.4,
        'reviews_count' => 70,
        'status' => 'active',
    ],
    [
        'category_id' => $booksCategory->id,
        'name_en' => 'Novel Book',
        'name_ar' => 'رواية',
        'description_en' => 'Best-selling novel with captivating story.',
        'description_ar' => 'رواية مبيعات متصدرة بقصة آسرة.',
        'slug' => 'novel-book',
        'sku' => 'NB-010',
        'brand' => 'ReadMore',
        'price' => 19.99,
        'quantity' => 150,
        'featured' => false,
        'rating' => 4.5,
        'reviews_count' => 180,
        'status' => 'active',
    ],
];

foreach ($products as $product) {
    try {
        Product::create($product);
        echo "Created product: {$product['name_en']}\n";
    } catch (\Exception $e) {
        echo "Error creating product {$product['name_en']}: {$e->getMessage()}\n";
    }
}

echo "\nProduct seeding completed successfully!\n";
echo "Total products added: " . count($products) . "\n";
