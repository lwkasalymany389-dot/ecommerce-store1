<?php
require __DIR__ . '/../vendor/autoload.php';
$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();
use Illuminate\Support\Facades\DB;

// Original placeholder images
$placeholderImages = [
    1 => 'https://placehold.co/400x400/333/FFF?text=Headphones',
    2 => 'https://placehold.co/400x400/333/FFF?text=Smart+Watch',
    3 => 'https://placehold.co/400x400/333/FFF?text=T-Shirt',
    4 => 'https://placehold.co/400x400/333/FFF?text=Lamp',
    5 => 'https://placehold.co/400x400/333/FFF?text=Shoes',
    6 => 'https://placehold.co/400x400/333/FFF?text=Laptop+Stand',
    7 => 'https://placehold.co/400x400/333/FFF?text=Mouse',
    8 => 'https://placehold.co/400x400/333/FFF?text=Keyboard',
    9 => 'https://placehold.co/400x400/333/FFF?text=Yoga+Mat',
    10 => 'https://placehold.co/400x400/333/FFF?text=Book',
];

echo "Reverting all products to placeholder images...\n\n";

foreach ($placeholderImages as $productId => $imageUrl) {
    DB::table('product_images')->where('product_id', $productId)->update(['image' => $imageUrl]);
    echo "Product {$productId} reverted to placeholder\n";
}

echo "\nDone!\n";
