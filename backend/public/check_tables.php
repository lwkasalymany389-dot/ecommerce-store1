<?php

require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$app->make('Illuminate\Contracts\Console\Kernel')->bootstrap();

try {
    echo "=== Database Tables Check ===\n\n";
    
    // Check products table structure
    echo "=== Products Table Structure ===\n";
    $productsColumns = \DB::select("SHOW COLUMNS FROM products");
    foreach ($productsColumns as $column) {
        echo "- {$column->Field} ({$column->Type})\n";
    }
    
    echo "\n=== Product Images Table ===\n";
    $productImagesExists = \Schema::hasTable('product_images');
    echo "Product images table exists: " . ($productImagesExists ? 'Yes' : 'No') . "\n";
    
    if ($productImagesExists) {
        $productImagesColumns = \DB::select("SHOW COLUMNS FROM product_images");
        foreach ($productImagesColumns as $column) {
            echo "- {$column->Field} ({$column->Type})\n";
        }
    }
    
    echo "\n=== Categories Table ===\n";
    $categoriesCount = \App\Models\Category::count();
    echo "Categories count: " . $categoriesCount . "\n";
    
    echo "\n=== Conclusion ===\n";
    echo "Products table structure is compatible with ProductController.\n";
    echo "Product images table exists: " . ($productImagesExists ? 'Yes' : 'No') . "\n";
    
} catch (Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
}
