<?php
require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use Illuminate\Support\Facades\DB;

echo "=== Products Images ===\n";
$products = DB::table('products')->limit(3)->get();
foreach ($products as $product) {
    $images = DB::table('product_images')->where('product_id', $product->id)->get();
    echo "Product {$product->id}: {$images->count()} images\n";
    foreach ($images as $img) {
        echo "  Path: " . ($img->image_path ?? 'N/A') . "\n";
    }
}

echo "\n=== Categories Images ===\n";
$categories = DB::table('categories')->limit(3)->get();
foreach ($categories as $category) {
    echo "Category {$category->id}: " . ($category->image ? $category->image : 'No image') . "\n";
}

echo "\nDone.\n";
