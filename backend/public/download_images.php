<?php
echo "=== Downloading and Adding Product Images ===\n";

require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use Illuminate\Support\Facades\DB;

// Sample product images from Unsplash
$productImages = [
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
    'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400',
    'https://images.unsplash.com/photo-1560343090-f0409e92791a?w=400',
    'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=400',
    'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400',
    'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=400',
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400',
    'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400',
    'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=400',
];

// Sample category images from Unsplash
$categoryImages = [
    'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400',
    'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400',
    'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400',
    'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=400',
    'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400',
];

try {
    // Download and add product images
    $products = DB::table('products')->get();
    echo "Found {$products->count()} products\n";
    
    foreach ($products as $product) {
        $existing = DB::table('product_images')->where('product_id', $product->id)->count();
        if ($existing > 0) {
            echo "Product {$product->id} already has images\n";
            continue;
        }
        
        $imageUrl = $productImages[($product->id - 1) % count($productImages)];
        $localPath = 'images/products/product-' . $product->id . '.jpg';
        
        // Download image
        $imageData = file_get_contents($imageUrl);
        if ($imageData) {
            $fullPath = __DIR__ . '/' . $localPath;
            file_put_contents($fullPath, $imageData);
            
            // Add to database
            DB::table('product_images')->insert([
                'product_id' => $product->id,
                'image_path' => $localPath,
                'is_primary' => true,
                'sort_order' => 0,
                'created_at' => now(),
                'updated_at' => now(),
            ]);
            
            echo "Downloaded and added image to product {$product->id}: {$localPath}\n";
        } else {
            echo "Failed to download image for product {$product->id}\n";
        }
    }
    
    // Download and add category images
    echo "\n=== Downloading and Adding Category Images ===\n";
    $categories = DB::table('categories')->get();
    echo "Found {$categories->count()} categories\n";
    
    foreach ($categories as $category) {
        if (!empty($category->image)) {
            echo "Category {$category->id} already has image\n";
            continue;
        }
        
        $imageUrl = $categoryImages[($category->id - 1) % count($categoryImages)];
        $localPath = 'images/categories/category-' . $category->id . '.jpg';
        
        // Download image
        $imageData = file_get_contents($imageUrl);
        if ($imageData) {
            $fullPath = __DIR__ . '/' . $localPath;
            file_put_contents($fullPath, $imageData);
            
            // Add to database
            DB::table('categories')->where('id', $category->id)->update(['image' => $localPath]);
            
            echo "Downloaded and added image to category {$category->id}: {$localPath}\n";
        } else {
            echo "Failed to download image for category {$category->id}\n";
        }
    }
    
    echo "\nDone!\n";
    
} catch (\Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
    echo "File: " . $e->getFile() . "\n";
    echo "Line: " . $e->getLine() . "\n";
}
