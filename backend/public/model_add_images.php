<?php
require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Models\Product;
use App\Models\ProductImage;

echo "=== Adding Product Images Using Models ===\n";

// Clear existing images
ProductImage::truncate();
echo "Cleared existing product images\n";

// Sample product images
$images = [
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
    'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400',
    'https://images.unsplash.com/photo-1560343090-f0409e92791a?w=400',
    'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=400',
    'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400',
    'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=400',
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400',
    'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400',
    'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=400',
];

$products = Product::all();
echo "Found {$products->count()} products\n\n";

foreach ($products as $product) {
    $imageUrl = $images[($product->id - 1) % count($images)];
    
    $product->images()->create([
        'image' => $imageUrl,
        'is_primary' => true,
        'sort_order' => 0,
    ]);
    
    echo "Added image to product {$product->id} ({$product->name_en}): {$imageUrl}\n";
}

echo "\nTotal images: " . ProductImage::count() . "\n";
echo "Done!\n";
