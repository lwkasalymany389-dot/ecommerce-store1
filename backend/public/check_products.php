<?php
require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use Illuminate\Support\Facades\DB;

echo "Checking products table...\n\n";

try {
    // Check if products table exists and has data
    $productCount = DB::table('products')->count();
    echo "Products in database: $productCount\n";

    // Check if categories table exists
    $categoryCount = DB::table('categories')->count();
    echo "Categories in database: $categoryCount\n";

    // Check if product_images table exists
    $imageCount = DB::table('product_images')->count();
    echo "Product images in database: $imageCount\n\n";

    if ($productCount == 0) {
        echo "ERROR: No products found in database!\n";
        exit(1);
    }

    // Sample product data
    echo "=== Sample Product ===\n";
    $product = DB::table('products')->first();
    if ($product) {
        echo "ID: {$product->id}\n";
        echo "Name EN: {$product->name_en}\n";
        echo "Name AR: {$product->name_ar}\n";
        echo "Slug: {$product->slug}\n";
        echo "Price: {$product->price}\n";
        echo "Status: {$product->status}\n";
        echo "Featured: " . ($product->featured ?? 'NULL') . "\n";
        echo "Category ID: {$product->category_id}\n";
        echo "Quantity: {$product->quantity}\n";
        echo "Track Quantity: " . ($product->track_quantity ?? 'NULL') . "\n";
    } else {
        echo "No products found!\n";
    }

    // Check if track_quantity column exists
    $columns = DB::select("DESCRIBE products");
    echo "\n=== Products Table Columns ===\n";
    $hasTrackQuantity = false;
    foreach ($columns as $column) {
        echo "- {$column->Field} ({$column->Type})\n";
        if ($column->Field == 'track_quantity') {
            $hasTrackQuantity = true;
        }
    }

    if (!$hasTrackQuantity) {
        echo "\nERROR: track_quantity column is missing!\n";
        echo "This column is required by ProductController scopeInStock\n";
    }

} catch (\Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
    echo "File: " . $e->getFile() . "\n";
    echo "Line: " . $e->getLine() . "\n";
}
