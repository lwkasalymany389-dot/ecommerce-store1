<?php
require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Models\Product;
use App\Models\ProductImage;

echo "Adding images to products...\n";

$products = Product::all();

$imageUrls = [
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
    'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500',
    'https://images.unsplash.com/photo-1560343090-f0409e92791a?w=500',
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
    'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500',
    'https://images.unsplash.com/photo-1587829741301-dc798b91add1?w=500',
    'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=500',
    'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500',
    'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500',
];

foreach ($products as $index => $product) {
    // Check if product already has images
    if ($product->images()->count() > 0) {
        echo "Product {$product->name_en} already has images. Skipping.\n";
        continue;
    }

    $imageUrl = $imageUrls[$index % count($imageUrls)];
    
    try {
        ProductImage::create([
            'product_id' => $product->id,
            'image_path' => $imageUrl,
            'is_primary' => true,
            'sort_order' => 0,
        ]);
        echo "Added image to product: {$product->name_en}\n";
    } catch (\Exception $e) {
        echo "Error adding image to {$product->name_en}: {$e->getMessage()}\n";
    }
}

echo "\nDone!\n";
