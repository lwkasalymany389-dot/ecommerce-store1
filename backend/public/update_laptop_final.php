<?php
require __DIR__ . '/../vendor/autoload.php';
$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();
use Illuminate\Support\Facades\DB;

// Appropriate laptop stand image (different)
$appropriateImage = 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=400';

$currentImg = DB::table('product_images')->where('product_id', 6)->value('image');

echo "Current image for Laptop Stand (Product 6): {$currentImg}\n";
echo "Changing to appropriate image: {$appropriateImage}\n\n";

DB::table('product_images')->where('product_id', 6)->update(['image' => $appropriateImage]);

$updatedImg = DB::table('product_images')->where('product_id', 6)->value('image');
echo "Updated image: {$updatedImg}\n";
echo "Done!\n";
