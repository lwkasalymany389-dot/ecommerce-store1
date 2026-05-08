<?php
echo "Checking images in database...\n\n";

require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use Illuminate\Support\Facades\DB;

echo "Checking images in database...\n\n";

try {
    // Check products images
    echo "=== Products Images ===\n";
    $products = DB::table('products')->get();
    echo "Total products: " . $products->count() . "\n\n";
    
    foreach ($products as $product) {
        $images = DB::table('product_images')->where('product_id', $product->id)->get();
        echo "Product ID {$product->id} ({$product->name_en}): " . $images->count() . " images\n";
        foreach ($images as $image) {
            $path = $image->image_path ?? $image->path ?? 'unknown';
            echo "  - {$path} (primary: " . ($image->is_primary ? 'yes' : 'no') . ")\n";
        }
    }
    
    echo "\n=== Categories Images ===\n";
    $categories = DB::table('categories')->get();
    echo "Total categories: " . $categories->count() . "\n\n";
    
    foreach ($categories as $category) {
        echo "Category ID {$category->id} ({$category->name_en}): ";
        echo ($category->image ? "has image: {$category->image}" : "no image") . "\n";
    }
    
} catch (\Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
    echo "File: " . $e->getFile() . "\n";
    echo "Line: " . $e->getLine() . "\n";
}
