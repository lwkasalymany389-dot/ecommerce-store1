<?php

require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$app->make('Illuminate\Contracts\Console\Kernel')->bootstrap();

try {
    echo "=== Direct API Test ===\n\n";
    
    // Test products controller directly
    echo "=== Testing ProductController::index() ===\n";
    $request = new \Illuminate\Http\Request();
    $productController = new \App\Http\Controllers\Api\ProductController();
    $productsResponse = $productController->index($request);
    
    echo "Status: " . $productsResponse->status() . "\n";
    $productsData = $productsResponse->getData(true);
    echo "Success: " . ($productsData['success'] ?? 'false') . "\n";
    if (isset($productsData['data']['products'])) {
        echo "Products count: " . count($productsData['data']['products']) . "\n";
    }
    
    echo "\n";
    
    // Test categories controller directly
    echo "=== Testing CategoryController::index() ===\n";
    $request = new \Illuminate\Http\Request();
    $categoryController = new \App\Http\Controllers\Api\CategoryController();
    $categoriesResponse = $categoryController->index($request);
    
    echo "Status: " . $categoriesResponse->status() . "\n";
    $categoriesData = $categoriesResponse->getData(true);
    echo "Success: " . ($categoriesData['success'] ?? 'false') . "\n";
    if (isset($categoriesData['data']['categories'])) {
        echo "Categories count: " . count($categoriesData['data']['categories']) . "\n";
    }
    
} catch (Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
    echo "Stack trace:\n" . $e->getTraceAsString() . "\n";
}
