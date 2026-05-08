<?php
require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Models\Product;
use App\Models\Category;

echo "Testing API data...\n\n";

try {
    // Test products
    echo "=== Products ===\n";
    $products = Product::with(['category', 'images'])->get();
    echo "Total products: " . $products->count() . "\n";
    echo "Featured products: " . Product::where('featured', true)->count() . "\n";
    echo "Active products: " . Product::where('status', 'active')->count() . "\n\n";

    // Test categories
    echo "=== Categories ===\n";
    $categories = Category::all();
    echo "Total categories: " . $categories->count() . "\n";
    echo "Featured categories: " . Category::where('featured', true)->count() . "\n";
    echo "Active categories: " . Category::where('is_active', true)->count() . "\n\n";

    // Test product images
    echo "=== Product Images ===\n";
    $productsWithImages = Product::whereHas('images')->count();
    echo "Products with images: " . $productsWithImages . "\n\n";

    // Sample data
    echo "=== Sample Product ===\n";
    $product = Product::with(['category', 'images'])->first();
    if ($product) {
        echo "ID: " . $product->id . "\n";
        echo "Name: " . $product->name_en . "\n";
        echo "Slug: " . $product->slug . "\n";
        echo "Price: " . $product->price . "\n";
        echo "Featured: " . ($product->featured ? 'Yes' : 'No') . "\n";
        echo "Status: " . $product->status . "\n";
        echo "Category: " . ($product->category ? $product->category->name_en : 'None') . "\n";
        echo "Images count: " . $product->images->count() . "\n";
        if ($product->images->count() > 0) {
            echo "Primary image: " . $product->images->first()->image_path . "\n";
        }
    } else {
        echo "No products found in database!\n";
    }

    echo "\nDone!\n";
} catch (\Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
    echo "File: " . $e->getFile() . "\n";
    echo "Line: " . $e->getLine() . "\n";
}
