<?php

require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$app->make('Illuminate\Contracts\Console\Kernel')->bootstrap();

try {
    echo "=== Quick API Test ===\n\n";
    
    // Test products count
    $productsCount = \App\Models\Product::count();
    echo "Products in DB: {$productsCount}\n";
    
    // Test categories count
    $categoriesCount = \App\Models\Category::count();
    echo "Categories in DB: {$categoriesCount}\n";
    
    echo "\n=== Conclusion ===\n";
    if ($productsCount > 0) {
        echo "✓ Products exist in database\n";
    } else {
        echo "✗ No products in database\n";
    }
    
    if ($categoriesCount > 0) {
        echo "✓ Categories exist in database\n";
    } else {
        echo "✗ No categories in database\n";
    }
    
} catch (Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
}
