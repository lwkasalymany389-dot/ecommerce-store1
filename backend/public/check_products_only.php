<?php
require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use Illuminate\Support\Facades\DB;

echo "=== Checking Product Images ===\n";

$products = DB::table('products')->get();
echo "Total products: " . $products->count() . "\n\n";

foreach ($products as $product) {
    $images = DB::table('product_images')->where('product_id', $product->id)->get();
    echo "Product {$product->id} ({$product->name_en}): " . $images->count() . " images\n";
    
    if ($images->count() == 0) {
        DB::table('product_images')->insert([
            'product_id' => $product->id,
            'image_path' => 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
            'is_primary' => 1,
            'sort_order' => 0,
            'created_at' => date('Y-m-d H:i:s'),
            'updated_at' => date('Y-m-d H:i:s'),
        ]);
        echo "  -> Added image\n";
    }
}

echo "\nFinal count: " . DB::table('product_images')->count() . " product images\n";
echo "Done!\n";
