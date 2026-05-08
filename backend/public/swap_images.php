<?php
require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use Illuminate\Support\Facades\DB;

echo "=== Swapping Images ===\n";

// Get current images
$headphonesImg = DB::table('product_images')->where('product_id', 1)->first();
$mouseImg = DB::table('product_images')->where('product_id', 7)->first();

if ($headphonesImg && $mouseImg) {
    $temp = $headphonesImg->image;
    
    // Swap images
    DB::table('product_images')->where('product_id', 1)->update(['image' => $mouseImg->image]);
    DB::table('product_images')->where('product_id', 7)->update(['image' => $temp]);
    
    echo "Swapped images:\n";
    echo "Product 1 (Headphones) now has: {$mouseImg->image}\n";
    echo "Product 7 (Mouse) now has: {$temp}\n";
} else {
    echo "ERROR: Could not find images\n";
}

echo "\nDone!\n";
