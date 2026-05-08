<?php
require __DIR__ . '/../vendor/autoload.php';
$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();
use Illuminate\Support\Facades\DB;

// Original images
$originalImages = [
    1 => 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
    2 => 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
    7 => 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=400',
    9 => 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400',
    10 => 'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=400',
];

echo "Reverting all images to original...\n\n";

foreach ($originalImages as $productId => $imageUrl) {
    DB::table('product_images')->where('product_id', $productId)->update(['image' => $imageUrl]);
    echo "Product {$productId} reverted to: {$imageUrl}\n";
}

echo "\nDone!\n";
