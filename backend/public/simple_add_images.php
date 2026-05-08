<?php
require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use Illuminate\Support\Facades\DB;

echo "Adding product images...\n";

$products = DB::table('products')->get();
foreach ($products as $product) {
    $count = DB::table('product_images')->where('product_id', $product->id)->count();
    if ($count == 0) {
        DB::table('product_images')->insert([
            'product_id' => $product->id,
            'image_path' => 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
            'is_primary' => true,
            'sort_order' => 0,
            'created_at' => now(),
            'updated_at' => now(),
        ]);
        echo "Added image to product {$product->id}\n";
    }
}

echo "\nAdding category images...\n";

$categories = DB::table('categories')->get();
foreach ($categories as $category) {
    if (empty($category->image)) {
        DB::table('categories')->where('id', $category->id)->update([
            'image' => 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400'
        ]);
        echo "Added image to category {$category->id}\n";
    }
}

echo "\nDone!\n";
