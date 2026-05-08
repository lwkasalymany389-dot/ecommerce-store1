<?php
require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use Illuminate\Support\Facades\DB;

// Clear existing images
DB::table('product_images')->truncate();

// Sample product images
$images = [
    1 => 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
    2 => 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
    3 => 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400',
    4 => 'https://images.unsplash.com/photo-1560343090-f0409e92791a?w=400',
    5 => 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=400',
    6 => 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400',
    7 => 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=400',
    8 => 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400',
    9 => 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400',
    10 => 'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=400',
];

foreach ($images as $productId => $imageUrl) {
    DB::table('product_images')->insert([
        'product_id' => $productId,
        'image' => $imageUrl,
        'is_primary' => 1,
        'sort_order' => 0,
        'created_at' => date('Y-m-d H:i:s'),
        'updated_at' => date('Y-m-d H:i:s'),
    ]);
}

echo "Inserted " . count($images) . " product images\n";
echo "Done!\n";
