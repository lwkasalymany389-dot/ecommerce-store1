<?php
require __DIR__ . '/../vendor/autoload.php';
$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();
use Illuminate\Support\Facades\DB;

// Revert running shoes to original image
$originalShoesImage = 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400';

// New gaming keyboard image (appropriate)
$newKeyboardImage = 'https://images.unsplash.com/photo-1587829741301-dc798b91add1?w=400';

echo "Reverting running shoes to original image...\n";
DB::table('product_images')->where('product_id', 5)->update(['image' => $originalShoesImage]);
echo "Running Shoes updated to: {$originalShoesImage}\n\n";

echo "Updating gaming keyboard to appropriate image...\n";
DB::table('product_images')->where('product_id', 8)->update(['image' => $newKeyboardImage]);
echo "Gaming Keyboard updated to: {$newKeyboardImage}\n\n";

echo "Done!\n";
