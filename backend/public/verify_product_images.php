<?php
require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Models\Product;

echo "=== Product Images Check ===\n";
$products = Product::with('images')->get();
echo "Total products: " . $products->count() . "\n\n";

foreach ($products as $product) {
    echo "Product ID: {$product->id}\n";
    echo "Name EN: {$product->name_en}\n";
    echo "Images count: " . $product->images->count() . "\n";
    
    foreach ($product->images as $image) {
        echo "  - Image path: {$image->image_path}\n";
        echo "    Primary: " . ($image->is_primary ? 'yes' : 'no') . "\n";
    }
    
    echo "Primary Image URL: " . $product->primary_image_url . "\n\n";
}

echo "Done!\n";
