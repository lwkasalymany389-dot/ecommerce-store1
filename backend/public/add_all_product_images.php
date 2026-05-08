<?php
require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use Illuminate\Support\Facades\DB;

echo "Adding images to all products...\n";

// Sample product images from Unsplash
$productImages = [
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

$products = DB::table('products')->get();
echo "Total products: " . $products->count() . "\n\n";

$added = 0;
foreach ($products as $product) {
    // Check if product already has images
    $existing = DB::table('product_images')->where('product_id', $product->id)->count();
    
    if ($existing == 0) {
        $imageUrl = $productImages[($product->id - 1) % count($productImages)];
        
        DB::table('product_images')->insert([
            'product_id' => $product->id,
            'image' => $imageUrl,
            'is_primary' => 1,
            'sort_order' => 0,
            'created_at' => date('Y-m-d H:i:s'),
            'updated_at' => date('Y-m-d H:i:s'),
        ]);
        
        echo "Added image to product {$product->id} ({$product->name_en}): {$imageUrl}\n";
        $added++;
    } else {
        echo "Product {$product->id} already has {$existing} image(s)\n";
    }
}

echo "\nAdded {$added} product images\n";
echo "Done!\n";
