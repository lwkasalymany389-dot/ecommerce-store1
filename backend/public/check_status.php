<?php

require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$app->make('Illuminate\Contracts\Console\Kernel')->bootstrap();

try {
    echo "=== Checking Active Status ===\n\n";
    
    // Check products status
    echo "=== Products Status ===\n";
    $activeProducts = \App\Models\Product::where('status', 'active')->count();
    $inactiveProducts = \App\Models\Product::where('status', '!=', 'active')->count();
    $totalProducts = \App\Models\Product::count();
    
    echo "Total products: {$totalProducts}\n";
    echo "Active products: {$activeProducts}\n";
    echo "Inactive products: {$inactiveProducts}\n";
    
    if ($inactiveProducts > 0) {
        echo "\nInactive products:\n";
        $inactive = \App\Models\Product::where('status', '!=', 'active')->get();
        foreach ($inactive as $product) {
            echo "- ID: {$product->id}, Name: {$product->name_en}, Status: {$product->status}\n";
        }
    }
    
    echo "\n=== Categories Status ===\n";
    $activeCategories = \App\Models\Category::where('is_active', true)->count();
    $inactiveCategories = \App\Models\Category::where('is_active', false)->count();
    $totalCategories = \App\Models\Category::count();
    
    echo "Total categories: {$totalCategories}\n";
    echo "Active categories: {$activeCategories}\n";
    echo "Inactive categories: {$inactiveCategories}\n";
    
    if ($inactiveCategories > 0) {
        echo "\nInactive categories:\n";
        $inactive = \App\Models\Category::where('is_active', false)->get();
        foreach ($inactive as $category) {
            echo "- ID: {$category->id}, Name: {$category->name_en}, Active: {$category->is_active}\n";
        }
    }
    
} catch (Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
}
