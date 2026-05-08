<?php

require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$app->make('Illuminate\Contracts\Console\Kernel')->bootstrap();

try {
    echo "=== Testing Asset Path ===\n\n";
    
    $testPath = 'products/test.jpg';
    
    echo "Test path: {$testPath}\n";
    echo "Asset URL: " . asset('storage/' . $testPath) . "\n";
    echo "URL path: " . url('storage/' . $testPath) . "\n";
    echo "Full URL with domain: " . asset('storage/' . $testPath) . "\n\n";
    
    echo "APP_URL: " . env('APP_URL') . "\n";
    echo "ASSET_URL: " . env('ASSET_URL') . "\n\n";
    
    // Check if file exists
    $publicPath = public_path('storage/' . $testPath);
    echo "Public path: {$publicPath}\n";
    echo "Public exists: " . (file_exists($publicPath) ? 'Yes' : 'No') . "\n\n";
    
    // Check actual image
    $images = \Illuminate\Support\Facades\DB::table('product_images')
        ->where('image', 'like', 'products/%')
        ->first();
    
    if ($images) {
        echo "Sample local image:\n";
        echo "  Image path: {$images->image}\n";
        echo "  Asset URL: " . asset('storage/' . $images->image) . "\n";
        echo "  URL path: " . url('storage/' . $images->image) . "\n\n";
    }
    
} catch (Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
    echo "Stack trace:\n" . $e->getTraceAsString() . "\n";
}
