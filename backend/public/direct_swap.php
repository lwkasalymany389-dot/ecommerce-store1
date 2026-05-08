<?php
require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use Illuminate\Support\Facades\DB;

// Get current images
$img1 = DB::table('product_images')->where('product_id', 1)->value('image');
$img7 = DB::table('product_images')->where('product_id', 7)->value('image');

echo "Current:\n";
echo "Product 1: {$img1}\n";
echo "Product 7: {$img7}\n\n";

// Swap
DB::table('product_images')->where('product_id', 1)->update(['image' => $img7]);
DB::table('product_images')->where('product_id', 7)->update(['image' => $img1]);

echo "After swap:\n";
$newImg1 = DB::table('product_images')->where('product_id', 1)->value('image');
$newImg7 = DB::table('product_images')->where('product_id', 7)->value('image');
echo "Product 1: {$newImg1}\n";
echo "Product 7: {$newImg7}\n";
