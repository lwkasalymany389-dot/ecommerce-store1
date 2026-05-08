<?php

require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$app->make('Illuminate\Contracts\Console\Kernel')->bootstrap();

try {
    echo "=== Checking Product Descriptions ===\n\n";
    
    $products = \App\Models\Product::limit(10)->get();
    
    echo "Total products: {$products->count()}\n\n";
    
    foreach ($products as $product) {
        echo "ID: {$product->id}\n";
        echo "Name: {$product->name_en}\n";
        echo "Description (English): {$product->description_en}\n";
        echo "Description (Arabic): {$product->description_ar}\n";
        echo "---\n";
    }
    
} catch (Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
    echo "Stack trace:\n" . $e->getTraceAsString() . "\n";
}
