<?php
require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use Illuminate\Support\Facades\DB;

// Get images
$img1 = DB::table('product_images')->where('product_id', 1)->first();
$img7 = DB::table('product_images')->where('product_id', 7)->first();

if ($img1 && $img7) {
    echo "BEFORE SWAP:\n";
    echo "Product 1 (Headphones): " . $img1->image . "\n";
    echo "Product 7 (Mouse): " . $img7->image . "\n\n";
    
    // Swap
    $temp = $img1->image;
    DB::table('product_images')->where('id', $img1->id)->update(['image' => $img7->image]);
    DB::table('product_images')->where('id', $img7->id)->update(['image' => $temp]);
    
    echo "AFTER SWAP:\n";
    $newImg1 = DB::table('product_images')->where('product_id', 1)->first();
    $newImg7 = DB::table('product_images')->where('product_id', 7)->first();
    echo "Product 1 (Headphones): " . $newImg1->image . "\n";
    echo "Product 7 (Mouse): " . $newImg7->image . "\n";
    
    echo "\nSWAP SUCCESSFUL!\n";
} else {
    echo "ERROR: Images not found\n";
}
