<?php
require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use Illuminate\Support\Facades\DB;

echo "PRODUCT IMAGES:\n";
$images = DB::table('product_images')->get();
echo "Total: " . $images->count() . "\n";

foreach ($images as $img) {
    echo "Product ID: {$img->product_id}, Path: {$img->image}\n";
}

echo "\nPRODUCTS:\n";
$products = DB::table('products')->get();
echo "Total: " . $products->count() . "\n";

foreach ($products as $p) {
    $imgCount = DB::table('product_images')->where('product_id', $p->id)->count();
    echo "ID: {$p->id}, Name: {$p->name_en}, Images: {$imgCount}\n";
}
