<?php
require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use Illuminate\Support\Facades\DB;

// Current images
$img1 = DB::table('product_images')->where('product_id', 1)->value('image');
$img7 = DB::table('product_images')->where('product_id', 7)->value('image');

echo "BEFORE:\n";
echo "Product 1 (Headphones): {$img1}\n";
echo "Product 7 (Mouse): {$img7}\n\n";

// Swap
DB::table('product_images')->where('product_id', 1)->update(['image' => $img7]);
DB::table('product_images')->where('product_id', 7)->update(['image' => $img1]);

// Verify
$newImg1 = DB::table('product_images')->where('product_id', 1)->value('image');
$newImg7 = DB::table('product_images')->where('product_id', 7)->value('image');

echo "AFTER:\n";
echo "Product 1 (Headphones): {$newImg1}\n";
echo "Product 7 (Mouse): {$newImg7}\n";
