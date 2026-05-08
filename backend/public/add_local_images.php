<?php
echo "=== Adding Product Images ===\n";

require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use Illuminate\Support\Facades\DB;

try {
    $products = DB::table('products')->get();
    echo "Found {$products->count()} products\n";
    
    foreach ($products as $product) {
        $existing = DB::table('product_images')->where('product_id', $product->id)->count();
        if ($existing > 0) {
            echo "Product {$product->id} already has images\n";
            continue;
        }
        
        $imagePath = 'products/product-' . $product->id . '.jpg';
        DB::table('product_images')->insert([
            'product_id' => $product->id,
            'image_path' => $imagePath,
            'is_primary' => true,
            'sort_order' => 0,
            'created_at' => now(),
            'updated_at' => now(),
        ]);
        echo "Added image to product {$product->id}: {$imagePath}\n";
    }
    
    echo "\n=== Adding Category Images ===\n";
    $categories = DB::table('categories')->get();
    echo "Found {$categories->count()} categories\n";
    
    foreach ($categories as $category) {
        if (!empty($category->image)) {
            echo "Category {$category->id} already has image\n";
            continue;
        }
        
        $imagePath = 'categories/category-' . $category->id . '.jpg';
        DB::table('categories')->where('id', $category->id)->update(['image' => $imagePath]);
        echo "Added image to category {$category->id}: {$imagePath}\n";
    }
    
    echo "\nDone!\n";
    
} catch (\Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
    echo "File: " . $e->getFile() . "\n";
    echo "Line: " . $e->getLine() . "\n";
}
