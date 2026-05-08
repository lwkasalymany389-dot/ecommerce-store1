<?php
require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use Illuminate\Support\Facades\DB;

echo "PRODUCT IMAGES CHECK:\n";
$pcount = DB::table('product_images')->count();
echo "Current product images: {$pcount}\n";

if ($pcount < 10) {
    echo "Adding missing product images...\n";
    $products = DB::table('products')->get();
    foreach ($products as $p) {
        $exists = DB::table('product_images')->where('product_id', $p->id)->exists();
        if (!$exists) {
            DB::table('product_images')->insert([
                'product_id' => $p->id,
                'image_path' => 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
                'is_primary' => 1,
                'sort_order' => 0,
                'created_at' => date('Y-m-d H:i:s'),
                'updated_at' => date('Y-m-d H:i:s'),
            ]);
            echo "Added image to product {$p->id}\n";
        }
    }
}

echo "\nFINAL COUNTS:\n";
echo "Product images: " . DB::table('product_images')->count() . "\n";
echo "Category images: " . DB::table('categories')->whereNotNull('image')->count() . "\n";
