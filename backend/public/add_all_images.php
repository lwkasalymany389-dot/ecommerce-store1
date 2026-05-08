<?php
echo "Starting to add images...\n\n";

require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use Illuminate\Support\Facades\DB;

echo "Adding images to products and categories...\n\n";

try {
    // Sample product images (using placeholder URLs)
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

    // Sample category images
    $categoryImages = [
        'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400',
        'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400',
        'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400',
        'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=400',
        'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400',
    ];

    // Add images to products
    echo "=== Adding Product Images ===\n";
    $products = DB::table('products')->get();
    $imageIndex = 0;
    
    foreach ($products as $product) {
        // Check if product already has images
        $existingImages = DB::table('product_images')->where('product_id', $product->id)->count();
        
        if ($existingImages == 0) {
            $imageUrl = $productImages[$imageIndex % count($productImages)];
            
            DB::table('product_images')->insert([
                'product_id' => $product->id,
                'image_path' => $imageUrl,
                'is_primary' => true,
                'sort_order' => 0,
                'created_at' => now(),
                'updated_at' => now(),
            ]);
            
            echo "Added image to product {$product->id} ({$product->name_en}): {$imageUrl}\n";
            $imageIndex++;
        } else {
            echo "Product {$product->id} already has {$existingImages} image(s)\n";
        }
    }
    
    echo "\n=== Adding Category Images ===\n";
    $categories = DB::table('categories')->get();
    $imageIndex = 0;
    
    foreach ($categories as $category) {
        // Check if category already has image
        if (empty($category->image)) {
            $imageUrl = $categoryImages[$imageIndex % count($categoryImages)];
            
            DB::table('categories')
                ->where('id', $category->id)
                ->update(['image' => $imageUrl]);
            
            echo "Added image to category {$category->id} ({$category->name_en}): {$imageUrl}\n";
            $imageIndex++;
        } else {
            echo "Category {$category->id} already has image: {$category->image}\n";
        }
    }
    
    echo "\nDone!\n";
    
} catch (\Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
    echo "File: " . $e->getFile() . "\n";
    echo "Line: " . $e->getLine() . "\n";
}
