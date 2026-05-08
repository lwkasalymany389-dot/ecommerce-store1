<?php
require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

echo "=== Products Table Structure ===\n";
$columns = Schema::getColumnListing('products');
echo "Columns in products table:\n";
foreach ($columns as $column) {
    echo "  - {$column}\n";
}

echo "\n=== Sample Product Data ===\n";
$product = DB::table('products')->first();
if ($product) {
    echo "Product ID: {$product->id}\n";
    echo "Name EN: {$product->name_en}\n";
    echo "Image field: " . (isset($product->image) ? ($product->image ?: 'empty') : 'NOT EXISTS') . "\n";
    echo "Image path field: " . (isset($product->image_path) ? ($product->image_path ?: 'empty') : 'NOT EXISTS') . "\n";
} else {
    echo "No products found\n";
}

echo "\n=== Product Images Table Structure ===\n";
$columns = Schema::getColumnListing('product_images');
echo "Columns in product_images table:\n";
foreach ($columns as $column) {
    echo "  - {$column}\n";
}

echo "\n=== Product Images Count ===\n";
$count = DB::table('product_images')->count();
echo "Total product images: {$count}\n";
