<?php

require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$app->make('Illuminate\Contracts\Console\Kernel')->bootstrap();

try {
    echo "=== Testing API Update Endpoint ===\n\n";
    
    // Get admin user
    $adminUser = \App\Models\User::where('role', 'admin')->first();
    
    if (!$adminUser) {
        echo "Error: No admin user found\n";
        exit;
    }
    
    echo "Admin user: {$adminUser->email}\n\n";
    
    // Generate token
    $token = $adminUser->createToken('test')->plainTextToken;
    echo "Generated token: {$token}\n\n";
    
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
    echo "  Stock: {$product->quantity}\n\n";
    
    // Test PUT request
    echo "=== Testing PUT Request ===\n";
    
    $updateData = [
        'price' => 399.99,
        'stock' => 75,
        'description' => 'Updated via API',
        'brand' => 'Updated Brand',
    ];
    
    echo "Sending PUT request to: http://localhost/ecommerce-store1/backend/public/api/admin/products/{$product->id}\n";
    echo "Update data:\n";
    foreach ($updateData as $key => $value) {
        echo "- {$key}: {$value}\n";
    }
    
    echo "\n";
    
    $putResponse = \Illuminate\Support\Facades\Http::withHeaders([
        'Authorization' => 'Bearer ' . $token,
        'Accept' => 'application/json',
        'Content-Type' => 'application/json',
    ])->put('http://localhost/ecommerce-store1/backend/public/api/admin/products/' . $product->id, $updateData);
    
    echo "PUT Response status: " . $putResponse->status() . "\n";
    echo "PUT Response body:\n";
    echo $putResponse->body() . "\n\n";
    
    if ($putResponse->successful()) {
        echo "✓ PUT request successful\n\n";
    } else {
        echo "✗ PUT request failed\n\n";
    }
    
} catch (Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
    echo "Stack trace:\n" . $e->getTraceAsString() . "\n";
}
