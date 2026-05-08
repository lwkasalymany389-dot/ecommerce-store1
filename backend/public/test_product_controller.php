<?php
require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Models\Product;
use App\Models\ProductImage;

echo "Testing ProductController methods...\n\n";

try {
    // Test featured products
    echo "=== Featured Products ===\n";
    $featuredProducts = Product::with(['category', 'images'])
        ->where('status', 'active')
        ->where('featured', true)
        ->where(function ($q) {
            $q->where('track_quantity', false)
              ->orWhere('quantity', '>', 0);
        })
        ->limit(8)
        ->get();
    echo "Featured products count: " . $featuredProducts->count() . "\n";
    foreach ($featuredProducts as $product) {
        echo "- {$product->name_en} (ID: {$product->id})\n";
    }
    echo "\n";

    // Test latest products
    echo "=== Latest Products ===\n";
    $latestProducts = Product::with(['category', 'images'])
        ->where('status', 'active')
        ->where(function ($q) {
            $q->where('track_quantity', false)
              ->orWhere('quantity', '>', 0);
        })
        ->latest()
        ->limit(8)
        ->get();
    echo "Latest products count: " . $latestProducts->count() . "\n";
    foreach ($latestProducts as $product) {
        echo "- {$product->name_en} (ID: {$product->id})\n";
    }
    echo "\n";

    // Test all products with pagination
    echo "=== All Products ===\n";
    $allProducts = Product::with(['category', 'images'])
        ->where('status', 'active')
        ->paginate(12);
    echo "All products count: " . $allProducts->total() . "\n";
    echo "\n";

    echo "Done!\n";
} catch (\Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
    echo "File: " . $e->getFile() . "\n";
    echo "Line: " . $e->getLine() . "\n";
    echo "Trace:\n" . $e->getTraceAsString() . "\n";
}
