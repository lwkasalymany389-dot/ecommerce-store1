<?php

namespace Database\Seeders;

use App\Models\Product;
use App\Models\Category;
use Illuminate\Database\Seeder;

class ProductSeeder extends Seeder
{
    public function run(): void
    {
        $electronicsCategory = Category::where('slug', 'electronics')->first();
        $clothingCategory = Category::where('slug', 'clothing')->first();
        $homeCategory = Category::where('slug', 'home-garden')->first();

        $products = [
            [
                'category_id' => $electronicsCategory?->id,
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
                'category_id' => $electronicsCategory?->id,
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
                'category_id' => $clothingCategory?->id,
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
                'category_id' => $homeCategory?->id,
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
                'category_id' => $clothingCategory?->id,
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
        ];

        foreach ($products as $product) {
            Product::create($product);
        }
    }
}
