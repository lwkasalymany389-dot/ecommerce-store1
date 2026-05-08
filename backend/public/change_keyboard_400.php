<?php
require __DIR__ . '/../vendor/autoload.php';
$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();
use Illuminate\Support\Facades\DB;

// New gaming keyboard image (400x400 appropriate)
$newKeyboardImage = 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=400';

$currentImg = DB::table('product_images')->where('product_id', 8)->value('image');

echo "Current image for Gaming Keyboard (Product 8): {$currentImg}\n";
echo "New image: {$newKeyboardImage}\n\n";

DB::table('product_images')->where('product_id', 8)->update(['image' => $newKeyboardImage]);

$updatedImg = DB::table('product_images')->where('product_id', 8)->value('image');
echo "Updated image: {$updatedImg}\n";
echo "Done!\n";
