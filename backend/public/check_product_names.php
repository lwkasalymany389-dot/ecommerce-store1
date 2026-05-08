<?php

require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$app->make('Illuminate\Contracts\Console\Kernel')->bootstrap();

try {
    echo "=== Checking Product Names ===\n\n";
    
    $products = \App\Models\Product::limit(10)->get();
    
    echo "Total products: {$products->count()}\n\n";
    
    foreach ($products as $product) {
        echo "ID: {$product->id}\n";
        echo "Name (English): {$product->name_en}\n";
        echo "Name (Arabic): {$product->name_ar}\n";
        echo "Status: " . ($product->name_ar && $product->name_ar !== $product->name_en ? '✓ Translated' : '✗ Not translated') . "\n";
        echo "---\n";
    }
    
} catch (Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
    echo "Stack trace:\n" . $e->getTraceAsString() . "\n";
}
