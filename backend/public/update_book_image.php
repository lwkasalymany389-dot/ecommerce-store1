<?php
require __DIR__ . '/../vendor/autoload.php';
$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();
use Illuminate\Support\Facades\DB;

// New book image from Unsplash
$newBookImage = 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400';

$currentImg = DB::table('product_images')->where('product_id', 10)->value('image');

echo "Current image for Novel Book (Product 10): {$currentImg}\n";
echo "New image: {$newBookImage}\n\n";

DB::table('product_images')->where('product_id', 10)->update(['image' => $newBookImage]);

$updatedImg = DB::table('product_images')->where('product_id', 10)->value('image');
echo "Updated image: {$updatedImg}\n";
echo "Done!\n";
