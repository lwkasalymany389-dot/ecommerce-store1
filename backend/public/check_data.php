<?php

require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$app->make('Illuminate\Contracts\Console\Kernel')->bootstrap();

try {
    echo "=== Database Data Check ===\n\n";
    
    // Check products
    $productCount = \App\Models\Product::count();
    echo "Products count: {$productCount}\n";
    
    if ($productCount > 0) {
        $firstProduct = \App\Models\Product::first();
        echo "First product: {$firstProduct->name_en} (ID: {$firstProduct->id})\n";
    }
    
    // Check categories
    $categoryCount = \App\Models\Category::count();
    echo "Categories count: {$categoryCount}\n";
    
    if ($categoryCount > 0) {
        $firstCategory = \App\Models\Category::first();
        echo "First category: {$firstCategory->name_en} (ID: {$firstCategory->id})\n";
    }
    
    echo "\n=== API Endpoints Test ===\n";
    
    // Test products API
    echo "Testing GET /api/products\n";
    try {
        $response = \Illuminate\Support\Facades\Http::get('http://localhost:8000/api/products');
        echo "Status: {$response->status()}\n";
        if ($response->successful()) {
            $data = $response->json();
            echo "Products in API: " . (isset($data['data']['products']) ? count($data['data']['products']) : 0) . "\n";
        }
    } catch (Exception $e) {
        echo "Error: " . $e->getMessage() . "\n";
    }
    
    // Test categories API
    echo "\nTesting GET /api/categories\n";
    try {
        $response = \Illuminate\Support\Facades\Http::get('http://localhost:8000/api/categories');
        echo "Status: {$response->status()}\n";
        if ($response->successful()) {
            $data = $response->json();
            echo "Categories in API: " . (isset($data['data']['categories']) ? count($data['data']['categories']) : 0) . "\n";
        }
    } catch (Exception $e) {
        echo "Error: " . $e->getMessage() . "\n";
    }
    
} catch (Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
}
