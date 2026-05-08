<?php
require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use Illuminate\Support\Facades\DB;

echo "PRODUCT IMAGES:\n";
$products = DB::table('products')->get();
echo "Total products: " . $products->count() . "\n";

foreach ($products as $product) {
    $count = DB::table('product_images')->where('product_id', $product->id)->count();
    echo "Product {$product->id}: {$count} images\n";
    
    if ($count == 0) {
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

echo "\nCATEGORY IMAGES:\n";
$categories = DB::table('categories')->get();
echo "Total categories: " . $categories->count() . "\n";

foreach ($categories as $category) {
    echo "Category {$category->id}: " . ($category->image ? 'has image' : 'no image') . "\n";
    
    if (empty($category->image)) {
        DB::table('categories')->where('id', $category->id)->update([
            'image' => 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400'
        ]);
        echo "  -> Added image\n";
    }
}

echo "\nDone!\n";
