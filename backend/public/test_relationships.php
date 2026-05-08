<?php

require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$app->make('Illuminate\Contracts\Console\Kernel')->bootstrap();

try {
    echo "=== Testing Relationships ===\n\n";
    
    // Test basic product query
    echo "=== Basic Product Query ===\n";
    $products = \App\Models\Product::all();
    echo "Products count: " . $products->count() . "\n";
    
    // Test category relationship
    echo "\n=== Category Relationship ===\n";
    try {
        $product = \App\Models\Product::first();
        if ($product) {
            echo "Product: {$product->name_en}\n";
            $category = $product->category;
            echo "Category: " . ($category ? $category->name_en : 'null') . "\n";
        }
    } catch (Exception $e) {
        echo "Error: " . $e->getMessage() . "\n";
    }
    
    // Test images relationship
    echo "\n=== Images Relationship ===\n";
    try {
        $product = \App\Models\Product::first();
        if ($product) {
            $images = $product->images;
            echo "Images count: " . $images->count() . "\n";
        }
    } catch (Exception $e) {
        echo "Error: " . $e->getMessage() . "\n";
    }
    
    // Test variants relationship
    echo "\n=== Variants Relationship ===\n";
    try {
        $product = \App\Models\Product::first();
        if ($product) {
            $variants = $product->variants;
            echo "Variants count: " . $variants->count() . "\n";
        }
    } catch (Exception $e) {
        echo "Error: " . $e->getMessage() . "\n";
    }
    
} catch (Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
    echo "Stack trace:\n" . $e->getTraceAsString() . "\n";
}
