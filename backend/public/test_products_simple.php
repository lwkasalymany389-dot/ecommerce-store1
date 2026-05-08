<?php

require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$app->make('Illuminate\Contracts\Console\Kernel')->bootstrap();

try {
    echo "=== Testing Products Simple ===\n\n";
    
    // Test without paginate
    echo "=== Without Paginate ===\n";
    try {
        $query = \App\Models\Product::with(['category', 'images', 'variants'])->active();
        $products = $query->get();
        echo "Products count: " . $products->count() . "\n";
        
        if ($products->count() > 0) {
            $firstProduct = $products->first();
            echo "First product: {$firstProduct->name_en}\n";
        }
    } catch (Exception $e) {
        echo "Error: " . $e->getMessage() . "\n";
        echo "File: " . $e->getFile() . ":" . $e->getLine() . "\n";
    }
    
    // Test with paginate
    echo "\n=== With Paginate ===\n";
    try {
        $query = \App\Models\Product::with(['category', 'images', 'variants'])->active();
        $products = $query->paginate(12);
        echo "Products count: " . $products->count() . "\n";
        echo "Total: " . $products->total() . "\n";
        
        if ($products->count() > 0) {
            $items = $products->items();
            $firstProduct = $items[0];
            echo "First product: {$firstProduct->name_en}\n";
        }
    } catch (Exception $e) {
        echo "Error: " . $e->getMessage() . "\n";
        echo "File: " . $e->getFile() . ":" . $e->getLine() . "\n";
    }
    
} catch (Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
}
