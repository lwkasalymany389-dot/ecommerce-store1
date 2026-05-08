<?php
require __DIR__ . '/../vendor/autoload.php';
$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();
use Illuminate\Support\Facades\DB;

// Image from swap version
$swapVersionImage = 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400';

$currentImg = DB::table('product_images')->where('product_id', 6)->value('image');

echo "Current image for Laptop Stand (Product 6): {$currentImg}\n";
echo "Restoring to swap version: {$swapVersionImage}\n\n";

DB::table('product_images')->where('product_id', 6)->update(['image' => $swapVersionImage]);

$updatedImg = DB::table('product_images')->where('product_id', 6)->value('image');
echo "Restored image: {$updatedImg}\n";
echo "Done!\n";
