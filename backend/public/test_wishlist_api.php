<?php
require __DIR__ . '/../vendor/autoload.php';
$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();
use App\Models\Wishlist;
use App\Models\Product;

echo "Starting Wishlist API Test...\n\n";

$sessionId = 'sess_test123';
$productId = 1;

echo "Session ID: $sessionId\n";
echo "Product ID: $productId\n\n";

// Get product
$product = Product::find($productId);

if (!$product) {
    echo "ERROR: Product not found\n";
    exit;
}

echo "Product found: {$product->name_en}\n\n";

// Check if product already in wishlist
$existingItem = Wishlist::where('session_id', $sessionId)
    ->where('product_id', $productId)
    ->first();

if ($existingItem) {
    echo "Product already in wishlist. Deleting...\n";
    $existingItem->delete();
}

// Add to wishlist
try {
    echo "Attempting to add to wishlist...\n";
    $wishlistItem = Wishlist::create([
        'session_id' => $sessionId,
        'product_id' => $productId,
    ]);
    
    echo "\nSUCCESS: Product added to wishlist\n";
    echo "Wishlist ID: {$wishlistItem->id}\n";
    echo "Product ID: {$wishlistItem->product_id}\n";
    echo "Session ID: {$wishlistItem->session_id}\n";
    
    // Verify
    $check = Wishlist::where('session_id', $sessionId)
        ->where('product_id', $productId)
        ->first();
    
    if ($check) {
        echo "\nVERIFICATION: Product found in wishlist\n";
    } else {
        echo "\nVERIFICATION FAILED: Product not found in wishlist\n";
    }
    
    // Clean up
    $wishlistItem->delete();
    echo "\nCleaned up test data\n";
    echo "Test completed successfully\n";
    
} catch (\Exception $e) {
    echo "\nERROR: " . $e->getMessage() . "\n";
    echo "File: " . $e->getFile() . "\n";
    echo "Line: " . $e->getLine() . "\n";
}
