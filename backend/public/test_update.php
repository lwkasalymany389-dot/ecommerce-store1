<?php

require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$app->make('Illuminate\Contracts\Console\Kernel')->bootstrap();

try {
    echo "=== Testing Update Operation ===\n\n";
    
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
    
    // Test update with FormData (simulating frontend)
    echo "=== Testing Update with FormData ===\n";
    
    $updateData = [
        'description' => 'Updated description',
        'price' => 199.99,
        'stock' => 25,
        'category_id' => $product->category_id,
        'brand' => 'Updated Brand',
        'sku' => 'UPDATED-' . time(),
        '_method' => 'PUT',
    ];
    
    echo "Sending update data:\n";
    foreach ($updateData as $key => $value) {
        echo "- {$key}: {$value}\n";
    }
    
    echo "\n";
    
    $updateResponse = \Illuminate\Support\Facades\Http::asForm()->withHeaders([
        'Authorization' => 'Bearer ' . $token,
        'Accept' => 'application/json',
    ])->post('http://localhost/ecommerce-store1/backend/public/api/admin/products/' . $product->id, $updateData);
    
    echo "Update response status: " . $updateResponse->status() . "\n";
    echo "Update response body:\n";
    echo $updateResponse->body() . "\n\n";
    
    if ($updateResponse->successful()) {
        echo "✓ Update successful\n\n";
    } else {
        echo "✗ Update failed\n\n";
    }
    
} catch (Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
    echo "Stack trace:\n" . $e->getTraceAsString() . "\n";
}
