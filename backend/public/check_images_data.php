<?php

require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$app->make('Illuminate\Contracts\Console\Kernel')->bootstrap();

try {
    echo "=== Checking Images Data ===\n\n";
    
    // Get sample product images
    $images = \Illuminate\Support\Facades\DB::table('product_images')
        ->orderBy('id', 'desc')
        ->limit(5)
        ->get();
    
    echo "Sample product images:\n";
    foreach ($images as $image) {
        echo "- ID: {$image->id}\n";
        echo "  Product ID: {$image->product_id}\n";
        echo "  Image path: {$image->image}\n";
        echo "  Is primary: " . ($image->is_primary ? 'Yes' : 'No') . "\n";
        echo "  Full URL: " . asset('storage/' . $image->image) . "\n\n";
    }
    
    // Check if storage link exists
    $storageLink = public_path('storage');
    echo "Storage link exists: " . (is_link($storageLink) ? 'Yes (symlink)' : (file_exists($storageLink) ? 'Yes (directory)' : 'No')) . "\n\n";
    
    // Check if files exist
    foreach ($images as $image) {
        $storagePath = storage_path('app/public/' . $image->image);
        $publicPath = public_path('storage/' . $image->image);
        
        echo "Image: {$image->image}\n";
        echo "  Storage path: {$storagePath}\n";
        echo "  Storage exists: " . (file_exists($storagePath) ? 'Yes' : 'No') . "\n";
        echo "  Public path: {$publicPath}\n";
        echo "  Public exists: " . (file_exists($publicPath) ? 'Yes' : 'No') . "\n\n";
    }
    
} catch (Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
    echo "Stack trace:\n" . $e->getTraceAsString() . "\n";
}
