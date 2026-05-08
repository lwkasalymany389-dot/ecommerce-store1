<?php
require __DIR__ . '/../vendor/autoload.php';
$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();
use Illuminate\Support\Facades\DB;

// Get current images
$img6 = DB::table('product_images')->where('product_id', 6)->value('image');
$img7 = DB::table('product_images')->where('product_id', 7)->value('image');

echo "BEFORE SWAP:\n";
echo "Product 6 (Laptop Stand): {$img6}\n";
echo "Product 7 (Wireless Mouse): {$img7}\n\n";

// Swap images
DB::table('product_images')->where('product_id', 6)->update(['image' => $img7]);
DB::table('product_images')->where('product_id', 7)->update(['image' => $img6]);

// Verify
$newImg6 = DB::table('product_images')->where('product_id', 6)->value('image');
$newImg7 = DB::table('product_images')->where('product_id', 7)->value('image');

echo "AFTER SWAP:\n";
echo "Product 6 (Laptop Stand): {$newImg6}\n";
echo "Product 7 (Wireless Mouse): {$newImg7}\n";
