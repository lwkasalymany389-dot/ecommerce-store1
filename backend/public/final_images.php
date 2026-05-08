<?php
require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use Illuminate\Support\Facades\DB;

echo "PRODUCT IMAGES:\n";
$pimg = DB::table('product_images')->count();
echo "Total: {$pimg}\n";

if ($pimg == 0) {
    echo "Adding product images...\n";
    $products = DB::table('products')->get();
    foreach ($products as $p) {
        DB::table('product_images')->insert([
            'product_id' => $p->id,
            'image_path' => 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
            'is_primary' => 1,
            'sort_order' => 0,
            'created_at' => date('Y-m-d H:i:s'),
            'updated_at' => date('Y-m-d H:i:s'),
        ]);
    }
    echo "Done adding product images\n";
}

echo "\nCATEGORY IMAGES:\n";
$cimg = DB::table('categories')->whereNotNull('image')->count();
echo "Total with images: {$cimg}\n";

if ($cimg == 0) {
    echo "Adding category images...\n";
    $categories = DB::table('categories')->get();
    foreach ($categories as $c) {
        DB::table('categories')->where('id', $c->id)->update([
            'image' => 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400'
        ]);
    }
    echo "Done adding category images\n";
}

echo "\nFinal check:\n";
echo "Product images: " . DB::table('product_images')->count() . "\n";
echo "Category images: " . DB::table('categories')->whereNotNull('image')->count() . "\n";
