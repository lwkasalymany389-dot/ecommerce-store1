<?php
require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use Illuminate\Support\Facades\DB;

echo "Checking products in database...\n\n";

try {
    $products = DB::table('products')->get();
    
    echo "Total products: " . $products->count() . "\n\n";
    
    foreach ($products as $product) {
        echo "=== Product ID: {$product->id} ===\n";
        echo "name_en: " . ($product->name_en ?? 'NULL') . "\n";
        echo "name_ar: " . ($product->name_ar ?? 'NULL') . "\n";
        echo "description_en: " . ($product->description_en ?? 'NULL') . "\n";
        echo "description_ar: " . ($product->description_ar ?? 'NULL') . "\n";
        echo "price: " . $product->price . "\n";
        echo "status: " . $product->status . "\n";
        echo "category_id: " . $product->category_id . "\n";
        echo "\n";
        
        if ($product->id == 1) {
            break; // Just show first product
        }
    }
    
    // Check categories
    echo "\n=== Categories ===\n";
    $categories = DB::table('categories')->get();
    echo "Total categories: " . $categories->count() . "\n\n";
    
    foreach ($categories as $category) {
        echo "=== Category ID: {$category->id} ===\n";
        echo "name_en: " . ($category->name_en ?? 'NULL') . "\n";
        echo "name_ar: " . ($category->name_ar ?? 'NULL') . "\n";
        echo "description_en: " . ($category->description_en ?? 'NULL') . "\n";
        echo "description_ar: " . ($category->description_ar ?? 'NULL') . "\n";
        echo "\n";
        
        if ($category->id == 1) {
            break; // Just show first category
        }
    }
    
} catch (\Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
    echo "File: " . $e->getFile() . "\n";
    echo "Line: " . $e->getLine() . "\n";
}
