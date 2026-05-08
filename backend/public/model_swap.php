<?php
require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Models\Product;
use App\Models\ProductImage;

echo "=== Swapping Images ===\n";

$headphones = Product::find(1);
$mouse = Product::find(7);

echo "Before swap:\n";
echo "Headphones image: " . $headphones->primary_image_url . "\n";
echo "Mouse image: " . $mouse->primary_image_url . "\n\n";

// Get images
$headphonesImg = $headphones->images()->first();
$mouseImg = $mouse->images()->first();

if ($headphonesImg && $mouseImg) {
    $temp = $headphonesImg->image;
    $headphonesImg->image = $mouseImg->image;
    $mouseImg->image = $temp;
    
    $headphonesImg->save();
    $mouseImg->save();
    
    echo "After swap:\n";
    echo "Headphones image: " . $headphones->fresh()->primary_image_url . "\n";
    echo "Mouse image: " . $mouse->fresh()->primary_image_url . "\n";
}

echo "\nDone!\n";
