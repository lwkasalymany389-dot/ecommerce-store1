<?php

require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$app->make('Illuminate\Contracts\Console\Kernel')->bootstrap();

try {
    echo "=== Testing Update with Image ===\n\n";
    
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
    
    // Create a test product first
    echo "=== Creating test product ===\n";
    $createData = [
        'name' => 'Test Product Image ' . time(),
        'description' => 'Test description for image',
        'price' => 99.99,
        'stock' => 10,
        'category_id' => 1,
        'brand' => 'Test Brand',
        'sku' => 'IMG-' . time(),
    ];
    
    $createResponse = \Illuminate\Support\Facades\Http::withHeaders([
        'Authorization' => 'Bearer ' . $token,
        'Accept' => 'application/json',
        'Content-Type' => 'application/json',
    ])->post('http://localhost/ecommerce-store1/backend/public/api/admin/products', $createData);
    
    echo "Create status: " . $createResponse->status() . "\n";
    
    if ($createResponse->successful()) {
        $createDataJson = $createResponse->json();
        $productId = $createDataJson['data']['product']['id'];
        echo "Product created with ID: {$productId}\n\n";
        
        // Test update with image
        echo "=== Testing Update with Image ===\n";
        
        $updateData = [
            'name' => 'Updated Product ' . time(),
            'description' => 'Updated description',
            'price' => 149.99,
            'stock' => 20,
            'category_id' => 1,
            'brand' => 'Updated Brand',
            'sku' => 'UPDATED-' . time(),
        ];
        
        echo "Sending update data:\n";
        foreach ($updateData as $key => $value) {
            echo "- {$key}: {$value}\n";
        }
        
        echo "\n";
        
        // Try without image first
        $updateResponse = \Illuminate\Support\Facades\Http::withHeaders([
            'Authorization' => 'Bearer ' . $token,
            'Accept' => 'application/json',
            'Content-Type' => 'application/json',
        ])->post('http://localhost/ecommerce-store1/backend/public/api/admin/products/' . $productId, $updateData);
        
        echo "Update without image status: " . $updateResponse->status() . "\n";
        echo "Response body:\n";
        echo $updateResponse->body() . "\n\n";
        
        if ($updateResponse->successful()) {
            echo "✓ Update without image successful\n\n";
        } else {
            echo "✗ Update without image failed\n\n";
        }
        
        // Clean up
        echo "=== Cleaning up ===\n";
        $deleteResponse = \Illuminate\Support\Facades\Http::withHeaders([
            'Authorization' => 'Bearer ' . $token,
            'Accept' => 'application/json',
        ])->delete('http://localhost/ecommerce-store1/backend/public/api/admin/products/' . $productId);
        
        echo "Delete status: " . $deleteResponse->status() . "\n";
    }
    
} catch (Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
    echo "Stack trace:\n" . $e->getTraceAsString() . "\n";
}
