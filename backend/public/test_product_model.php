<?php

require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$app->make('Illuminate\Contracts\Console\Kernel')->bootstrap();

try {
    echo "=== Testing Product Model ===\n\n";
    
    // Test basic product query
    echo "=== Basic Product Query ===\n";
    $products = \App\Models\Product::all();
    echo "Products count: " . $products->count() . "\n";
    
    // Test product with relationships
    echo "\n=== Product with Relationships ===\n";
    try {
        $productWithRelations = \App\Models\Product::with(['category', 'images', 'variants'])->first();
        if ($productWithRelations) {
            echo "Product found: {$productWithRelations->name_en}\n";
            echo "Category: " . ($productWithRelations->category ? $productWithRelations->category->name_en : 'null') . "\n";
            echo "Images count: " . $productWithRelations->images->count() . "\n";
            echo "Variants count: " . $productWithRelations->variants->count() . "\n";
        } else {
            echo "No product found\n";
        }
    } catch (Exception $e) {
        echo "Error with relationships: " . $e->getMessage() . "\n";
    }
    
    // Test active scope
    echo "\n=== Active Scope ===\n";
    try {
        $activeProducts = \App\Models\Product::active()->get();
        echo "Active products count: " . $activeProducts->count() . "\n";
    } catch (Exception $e) {
        echo "Error with active scope: " . $e->getMessage() . "\n";
    }
    
} catch (Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
    echo "Stack trace:\n" . $e->getTraceAsString() . "\n";
}
