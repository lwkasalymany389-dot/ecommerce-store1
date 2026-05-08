<?php
require __DIR__ . '/../vendor/autoload.php';
$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();
use Illuminate\Support\Facades\DB;

// Restore original images from database
$originalImages = [
    1 => 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
    2 => 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
    3 => 'https://placehold.co/400x400/333/FFF?text=T-Shirt',
    4 => 'https://placehold.co/400x400/333/FFF?text=Lamp',
    5 => 'https://placehold.co/400x400/333/FFF?text=Shoes',
    6 => 'https://placehold.co/400x400/333/FFF?text=Laptop+Stand',
    7 => 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=400',
    8 => 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400',
    9 => 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400',
    10 => 'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=400',
];

echo "Restoring original images...\n";
foreach ($originalImages as $productId => $imageUrl) {
    DB::table('product_images')->where('product_id', $productId)->update(['image' => $imageUrl]);
}
echo "Done!\n\n";

// Now perform the requested swaps
echo "Performing swaps...\n";

// Swap Product 1 (Headphones) and Product 7 (Mouse)
$img1 = DB::table('product_images')->where('product_id', 1)->value('image');
$img7 = DB::table('product_images')->where('product_id', 7)->value('image');
DB::table('product_images')->where('product_id', 1)->update(['image' => $img7]);
DB::table('product_images')->where('product_id', 7)->update(['image' => $img1]);
echo "Swapped Product 1 and Product 7\n";

// Swap Product 2 (Smart Watch) and Product 9 (Yoga Mat)
$img2 = DB::table('product_images')->where('product_id', 2)->value('image');
$img9 = DB::table('product_images')->where('product_id', 9)->value('image');
DB::table('product_images')->where('product_id', 2)->update(['image' => $img9]);
DB::table('product_images')->where('product_id', 9)->update(['image' => $img2]);
echo "Swapped Product 2 and Product 9\n";

echo "\nDone!\n";
