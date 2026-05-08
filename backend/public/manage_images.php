<?php
require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Models\Product;
use App\Models\Category;

echo "=== Checking Products Images ===\n";
$products = Product::with('images')->get();
echo "Total products: " . $products->count() . "\n";

$addedCount = 0;
foreach ($products as $product) {
    echo "Product {$product->id} ({$product->name_en}): " . $product->images->count() . " images\n";
    
    if ($product->images->count() == 0) {
        $product->images()->create([
            'image_path' => 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
            'is_primary' => true,
            'sort_order' => 0,
        ]);
        echo "  -> Added image\n";
        $addedCount++;
    }
}

echo "Added {$addedCount} product images\n\n";

echo "=== Checking Categories Images ===\n";
$categories = Category::all();
echo "Total categories: " . $categories->count() . "\n";

$addedCount = 0;
foreach ($categories as $category) {
    echo "Category {$category->id} ({$category->name_en}): " . ($category->image ? 'has image' : 'no image') . "\n";
    
    if (empty($category->image)) {
        $category->update([
            'image' => 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400'
        ]);
        echo "  -> Added image\n";
        $addedCount++;
    }
}

echo "Added {$addedCount} category images\n";
echo "\nDone!\n";
