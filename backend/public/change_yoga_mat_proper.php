<?php
require __DIR__ . '/../vendor/autoload.php';
$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();
use Illuminate\Support\Facades\DB;

// Appropriate yoga mat image (400x400)
$yogaMatImage = 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=400';

$currentImg = DB::table('product_images')->where('product_id', 9)->value('image');

echo "Current image for Yoga Mat (Product 9): {$currentImg}\n";
echo "Changing to: {$yogaMatImage}\n\n";

DB::table('product_images')->where('product_id', 9)->update(['image' => $yogaMatImage]);

$updatedImg = DB::table('product_images')->where('product_id', 9)->value('image');
echo "Updated image: {$updatedImg}\n";
echo "Done!\n";
