<?php
require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use Illuminate\Support\Facades\DB;

echo "=== Product Images ===\n";
$images = DB::table('product_images')->get();
echo "Total: " . $images->count() . "\n\n";

foreach ($images as $img) {
    $product = DB::table('products')->where('id', $img->product_id)->first();
    echo "Product ID: {$img->product_id}\n";
    echo "Name EN: " . ($product->name_en ?? 'N/A') . "\n";
    echo "Image: {$img->image}\n";
    echo "Primary: " . ($img->is_primary ? 'yes' : 'no') . "\n\n";
}
