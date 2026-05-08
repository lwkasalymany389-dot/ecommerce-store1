<?php

require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$app->make('Illuminate\Contracts\Console\Kernel')->bootstrap();

try {
    echo "=== Translating Product Names to Arabic ===\n\n";
    
    // Get products that need translation (name_ar is null or same as name_en)
    $products = \App\Models\Product::where(function($query) {
        $query->whereNull('name_ar')
              ->orWhere('name_ar', '=', \DB::raw('name_en'));
    })->get();
    
    echo "Found {$products->count()} products that need translation\n\n";
    
    if ($products->count() === 0) {
        echo "All products are already translated.\n";
        exit;
    }
    
    // Simple translation mapping
    $translations = [
        'Wireless Bluetooth Headphones' => 'سماعات بلوتوث لاسلكية',
        'Smart Watch Pro' => 'ساعة ذكية برو',
        'Premium Cotton T-Shirt' => 'تيشيرت قطني ممتاز',
        'Modern Desk Lamp' => 'مصباح مكتب عصري',
        'Running Shoes' => 'حذاء رياضي للجري',
        'Wireless Mouse' => 'فأرة لاسلكية',
        'Yoga Mat' => 'سجادة يوغا',
        'Novel Book' => 'رواية',
        'Smart Watch Series 5' => 'ساعة ذكية سلسلة 5',
        'Laptop Pro 15"' => 'لابتوب برو 15 بوصة',
        'Smartphone X Pro' => 'هاتف ذكي إكس برو',
        'Wireless Earbuds' => 'سماعات أذن لاسلكية',
        'Portable Charger' => 'شاحن محمول',
        'USB-C Cable' => 'كابل USB-C',
        'Mechanical Keyboard' => 'لوحة مفاتيح ميكانيكية',
        'External Hard Drive' => 'قرص صلب خارجي',
        'Monitor 27"' => 'شاشة 27 بوصة',
        'Webcam HD' => 'كاميرا ويب عالية الدقة',
        'Speaker System' => 'نظام مكبرات صوت',
        'Router Wi-Fi 6' => 'راوتر واي فاي 6',
        'Tablet Pro' => 'تابلت برو',
        'Gaming Console' => 'جهاز ألعاب',
        'Graphics Card' => 'كرت شاشة',
        'RAM 16GB' => 'ذاكرة عشوائية 16 جيجابايت',
        'SSD 1TB' => 'قرص SSD 1 تيرابايت',
        'Power Bank' => 'بنك طاقة',
    ];
    
    $updated = 0;
    
    foreach ($products as $product) {
        $nameEn = $product->name_en;
        
        // Check if we have a translation
        if (isset($translations[$nameEn])) {
            $product->name_ar = $translations[$nameEn];
            $product->save();
            $updated++;
            echo "✓ Translated: {$nameEn} → {$translations[$nameEn]}\n";
        } else {
            // Keep English name if no translation available
            $product->name_ar = $nameEn;
            $product->save();
            $updated++;
            echo "- No translation found, keeping English: {$nameEn}\n";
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
