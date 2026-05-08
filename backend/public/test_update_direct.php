<?php

require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$app->make('Illuminate\Contracts\Console\Kernel')->bootstrap();

try {
    echo "=== Testing Update Directly ===\n\n";
    
    // Get a product to update
    $product = \App\Models\Product::first();
    
    if (!$product) {
        echo "Error: No product found\n";
        exit;
    }
    
    echo "Product to update:\n";
    echo "  ID: {$product->id}\n";
    echo "  Name: {$product->name_en}\n";
    echo "  Price: {$product->price}\n";
    echo "  Stock: {$product->quantity}\n";
    echo "  Category ID: {$product->category_id}\n\n";
    
    // Try to update directly
    echo "=== Trying to update directly ===\n";
    
    $updateData = [
        'price' => 299.99,
        'quantity' => 50,
    ];
    
    echo "Update data:\n";
    foreach ($updateData as $key => $value) {
        echo "- {$key}: {$value}\n";
    }
    
    echo "\n";
    
    try {
        $product->update($updateData);
        echo "✓ Update successful\n\n";
        
        // Reload product
        $product->refresh();
        echo "Updated product:\n";
        echo "  ID: {$product->id}\n";
        echo "  Name: {$product->name_en}\n";
        echo "  Price: {$product->price}\n";
        echo "  Stock: {$product->quantity}\n\n";
    } catch (\Exception $e) {
        echo "✗ Update failed\n";
        echo "Error: " . $e->getMessage() . "\n";
        echo "Stack trace:\n" . $e->getTraceAsString() . "\n\n";
    }
    
    // Check table structure
    echo "=== Checking products table structure ===\n";
    $columns = \Illuminate\Support\Facades\Schema::getColumnListing('products');
    echo "Columns in products table:\n";
    foreach ($columns as $column) {
        echo "- {$column}\n";
    }
    echo "\n";
    
} catch (Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
    echo "Stack trace:\n" . $e->getTraceAsString() . "\n";
}
