<?php
require __DIR__ . '/../vendor/autoload.php';
$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();
use Illuminate\Support\Facades\DB;

// New running shoes image (different from keyboard)
$newShoesImage = 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400';

$currentImg = DB::table('product_images')->where('product_id', 5)->value('image');

echo "Current image for Running Shoes (Product 5): {$currentImg}\n";
echo "New image: {$newShoesImage}\n\n";

DB::table('product_images')->where('product_id', 5)->update(['image' => $newShoesImage]);

$updatedImg = DB::table('product_images')->where('product_id', 5)->value('image');
echo "Updated image: {$updatedImg}\n";
echo "Done!\n";
