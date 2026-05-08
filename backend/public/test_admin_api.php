<?php
echo "Starting Admin API test...\n";

require __DIR__ . '/../vendor/autoload.php';

echo "Loaded vendor autoload...\n";

$app = require_once __DIR__ . '/../bootstrap/app.php';
echo "Loaded app...\n";

$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

echo "Bootstrapped kernel...\n";

use App\Models\Product;

echo "Testing Admin API response...\n\n";

try {
    // Test products with all fields
    $products = Product::with(['category', 'images'])->get();
    
    echo "Total products: " . $products->count() . "\n\n";
    
    if ($products->count() == 0) {
        echo "ERROR: No products found!\n";
        exit(1);
    }
    
    foreach ($products as $product) {
        echo "=== Product ID: {$product->id} ===\n";
        echo "Name (accessor): " . ($product->name ?? 'NULL') . "\n";
        echo "Name EN: " . ($product->name_en ?? 'NULL') . "\n";
        echo "Name AR: " . ($product->name_ar ?? 'NULL') . "\n";
        echo "Description: " . ($product->description ?? 'NULL') . "\n";
        echo "Price: " . $product->price . "\n";
        echo "Status: " . $product->status . "\n";
        echo "Category: " . ($product->category ? ($product->category->name ?? 'NULL') : 'NULL') . "\n";
        echo "Category Name EN: " . ($product->category ? ($product->category->name_en ?? 'NULL') : 'NULL') . "\n";
        echo "Category Name AR: " . ($product->category ? ($product->category->name_ar ?? 'NULL') : 'NULL') . "\n";
        echo "\n";
        
        // Show array representation
        echo "Array representation:\n";
        print_r($product->toArray());
        echo "\n";
        break; // Just show first product
    }
    
} catch (\Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
    echo "File: " . $e->getFile() . "\n";
    echo "Line: " . $e->getLine() . "\n";
}
