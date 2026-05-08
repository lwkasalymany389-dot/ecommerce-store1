<?php

require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$app->make('Illuminate\Contracts\Console\Kernel')->bootstrap();

try {
    echo "=== Testing CRUD Operations ===\n\n";
    
    // Get admin user
    $adminUser = \App\Models\User::where('role', 'admin')->first();
    
    if (!$adminUser) {
        echo "Error: No admin user found\n";
        exit;
    }
    
    echo "Admin user: {$adminUser->email}\n";
    echo "Admin ID: {$adminUser->id}\n\n";
    
    // Generate token
    $token = $adminUser->createToken('test')->plainTextToken;
    echo "Generated token: {$token}\n\n";
    
    // Test adding a product
    echo "=== Testing POST /api/admin/products (ADD) ===\n";
    
    $data = [
        'name' => 'Test Product CRUD ' . time(),
        'description' => 'Test description for CRUD',
        'price' => 99.99,
        'stock' => 10,
        'category_id' => 1,
        'brand' => 'Test Brand',
        'sku' => 'CRUD-' . time(),
    ];
    
    echo "Sending data:\n";
    foreach ($data as $key => $value) {
        echo "- {$key}: {$value}\n";
    }
    
    echo "\n";
    
    try {
        $response = \Illuminate\Support\Facades\Http::withHeaders([
            'Authorization' => 'Bearer ' . $token,
            'Accept' => 'application/json',
            'Content-Type' => 'application/json',
        ])->post('http://localhost/ecommerce-store1/backend/public/api/admin/products', $data);
        
        echo "Response status: " . $response->status() . "\n";
        echo "Response body:\n";
        echo $response->body() . "\n\n";
        
        if ($response->successful()) {
            $responseData = $response->json();
            if (isset($responseData['data']['product'])) {
                $newProductId = $responseData['data']['product']['id'];
                echo "Product created with ID: {$newProductId}\n\n";
                
                // Test updating the product
                echo "=== Testing POST /api/admin/products/{id} (UPDATE) ===\n";
                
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
                
                $updateResponse = \Illuminate\Support\Facades\Http::withHeaders([
                    'Authorization' => 'Bearer ' . $token,
                    'Accept' => 'application/json',
                    'Content-Type' => 'application/json',
                ])->post('http://localhost/ecommerce-store1/backend/public/api/admin/products/' . $newProductId, $updateData);
                
                echo "Response status: " . $updateResponse->status() . "\n";
                echo "Response body:\n";
                echo $updateResponse->body() . "\n\n";
                
                // Test deleting the product
                echo "=== Testing DELETE /api/admin/products/{id} (DELETE) ===\n";
                
                $deleteResponse = \Illuminate\Support\Facades\Http::withHeaders([
                    'Authorization' => 'Bearer ' . $token,
                    'Accept' => 'application/json',
                ])->delete('http://localhost/ecommerce-store1/backend/public/api/admin/products/' . $newProductId);
                
                echo "Response status: " . $deleteResponse->status() . "\n";
                echo "Response body:\n";
                echo $deleteResponse->body() . "\n\n";
            }
        }
    } catch (Exception $e) {
        echo "Error: " . $e->getMessage() . "\n";
    }
    
} catch (Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
    echo "Stack trace:\n" . $e->getTraceAsString() . "\n";
}
