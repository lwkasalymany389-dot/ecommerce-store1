<?php

require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$app->make('Illuminate\Contracts\Console\Kernel')->bootstrap();

try {
    echo "=== Translating Product Descriptions to Arabic ===\n\n";
    
    // Get products that need translation (description_ar is null or same as description_en)
    $products = \App\Models\Product::where(function($query) {
        $query->whereNull('description_ar')
              ->orWhere('description_ar', '=', \DB::raw('description_en'));
    })->get();
    
    echo "Found {$products->count()} products that need description translation\n\n";
    
    if ($products->count() === 0) {
        echo "All product descriptions are already translated.\n";
        exit;
    }
    
    // Simple translation mapping
    $translations = [
        'Updated via API' => 'تم التحديث عبر API',
        'Advanced smartwatch with health monitoring, GPS, and 7-day battery life.' => 'ساعة ذكية متقدمة مع مراقبة الصحة، GPS، وبطارية تدوم 7 أيام.',
        'Comfortable 100% cotton t-shirt available in multiple colors.' => 'تيشيرت قطني 100% مريح متوفر بألوان متعددة.',
        'LED desk lamp with adjustable brightness and USB charging port.' => 'مصباح مكتب LED مع سطوع قابل للتعديل ومنفذ شحن USB.',
        'Lightweight running shoes with cushioned sole for maximum comfort.' => 'حذاء رياضي خفيف الوزن بنعل مبطن لراحة قصوى.',
        'Ergonomic laptop stand for better posture and cooling.' => 'حامل لابتوب مريح لتحسين الوضعية والتبريد.',
        'Precision wireless mouse with ergonomic design.' => 'فأرة لاسلكية دقيقة بتصميم مريح.',
        'Mechanical gaming keyboard with RGB lighting.' => 'لوحة مفاتيح ميكانيكية للألعاب مع إضاءة RGB.',
        'Non-slip yoga mat with cushioned surface.' => 'سجادة يوغا مانعة للانزلاق بسطح مبطن.',
        'Best-selling novel with captivating story.' => 'رواية مبيعاتها عالية بقصة ساحرة.',
    ];
    
    $updated = 0;
    
    foreach ($products as $product) {
        $descEn = $product->description_en;
        
        // Check if we have a translation
        if (isset($translations[$descEn])) {
            $product->description_ar = $translations[$descEn];
            $product->save();
            $updated++;
            echo "✓ Translated description for: {$product->name_en}\n";
        } else {
            // Keep English description if no translation available
            $product->description_ar = $descEn;
            $product->save();
            $updated++;
            echo "- No translation found, keeping English description for: {$product->name_en}\n";
        }
    }
    
    echo "\n=== Summary ===\n";
    echo "Total products processed: {$products->count()}\n";
    echo "Products updated: {$updated}\n";
    echo "\nTranslation completed successfully.\n";
    
} catch (Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
    echo "Stack trace:\n" . $e->getTraceAsString() . "\n";
}
