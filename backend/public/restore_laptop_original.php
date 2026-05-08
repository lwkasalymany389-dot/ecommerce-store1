<?php
require __DIR__ . '/../vendor/autoload.php';
$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();
use Illuminate\Support\Facades\DB;

// Original placeholder image for laptop stand
$originalLaptopImage = 'https://placehold.co/400x400/333/FFF?text=Laptop+Stand';

$currentImg = DB::table('product_images')->where('product_id', 6)->value('image');

echo "Current image for Laptop Stand (Product 6): {$currentImg}\n";
echo "Restoring to original: {$originalLaptopImage}\n\n";

DB::table('product_images')->where('product_id', 6)->update(['image' => $originalLaptopImage]);

$updatedImg = DB::table('product_images')->where('product_id', 6)->value('image');
echo "Restored image: {$updatedImg}\n";
echo "Done!\n";
