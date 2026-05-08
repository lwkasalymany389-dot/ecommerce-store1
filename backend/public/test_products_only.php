<?php

require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$app->make('Illuminate\Contracts\Console\Kernel')->bootstrap();

try {
    echo "=== Testing Products Only ===\n\n";
    
    // Test products controller directly
    echo "=== Testing ProductController::index() ===\n";
    $request = new \Illuminate\Http\Request();
    $productController = new \App\Http\Controllers\Api\ProductController();
    
    try {
        $productsResponse = $productController->index($request);
        echo "Status: " . $productsResponse->status() . "\n";
        $productsData = $productsResponse->getData(true);
        echo "Success: " . ($productsData['success'] ?? 'false') . "\n";
        if (isset($productsData['data']['products'])) {
            echo "Products count: " . count($productsData['data']['products']) . "\n";
        } else {
            echo "No products data found\n";
            echo "Full response:\n";
            print_r($productsData);
        }
    } catch (Exception $e) {
        echo "Error in ProductController::index(): " . $e->getMessage() . "\n";
        echo "File: " . $e->getFile() . ":" . $e->getLine() . "\n";
    }
    
} catch (Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
}
