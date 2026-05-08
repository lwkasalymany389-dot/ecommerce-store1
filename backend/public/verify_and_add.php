<?php
require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Models\Product;
use App\Models\Category;

echo "Checking and adding images...\n\n";

// Products
$products = Product::all();
echo "Products: " . $products->count() . "\n";

foreach ($products as $product) {
    $imgCount = $product->images()->count();
    echo "Product {$product->id}: {$imgCount} images\n";
    
    if ($imgCount == 0) {
        $product->images()->create([
            'image_path' => 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
            'is_primary' => true,
            'sort_order' => 0,
        ]);
        echo "  -> Added\n";
    }
}

// Categories
echo "\nCategories:\n";
$categories = Category::all();
echo "Categories: " . $categories->count() . "\n";

foreach ($categories as $category) {
    $hasImage = !empty($category->image);
    echo "Category {$category->id}: " . ($hasImage ? 'has image' : 'no image') . "\n";
    
    if (!$hasImage) {
        $category->image = 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400';
        $category->save();
        echo "  -> Added\n";
    }
}

echo "\nDone!\n";
