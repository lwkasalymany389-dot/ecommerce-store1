<?php
require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use Illuminate\Support\Facades\DB;

echo "Checking product_images table...\n";
$images = DB::table('product_images')->get();
echo "Total images: " . $images->count() . "\n";

if ($images->count() > 0) {
    $first = $images->first();
    echo "First image data:\n";
    foreach ($first as $key => $value) {
        echo "  {$key}: {$value}\n";
    }
}

echo "\nChecking categories table...\n";
$categories = DB::table('categories')->get();
echo "Total categories: " . $categories->count() . "\n";

$withImages = 0;
foreach ($categories as $cat) {
    if (!empty($cat->image)) {
        $withImages++;
    }
}
echo "Categories with images: {$withImages}\n";
