<?php
require __DIR__ . '/../vendor/autoload.php';
$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();
use Illuminate\Support\Facades\DB;

// Appropriate images for remaining products
$images = [
    3 => 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400', // T-Shirt
    4 => 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400', // Desk Lamp
    5 => 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400', // Running Shoes
    6 => 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400', // Laptop Stand
];

echo "Adding images for remaining products...\n\n";

foreach ($images as $productId => $imageUrl) {
    DB::table('product_images')->where('product_id', $productId)->update(['image' => $imageUrl]);
    echo "Product {$productId} updated: {$imageUrl}\n";
}

echo "\nDone!\n";
