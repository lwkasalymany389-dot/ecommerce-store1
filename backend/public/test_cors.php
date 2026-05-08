<?php

require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$app->make('Illuminate\Contracts\Console\Kernel')->bootstrap();

try {
    echo "=== Testing CORS ===\n\n";
    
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
    
    // Test GET request
    echo "=== Testing GET /api/admin/products ===\n";
    
    $getResponse = \Illuminate\Support\Facades\Http::withHeaders([
        'Authorization' => 'Bearer ' . $token,
        'Accept' => 'application/json',
    ])->get('http://localhost/ecommerce-store1/backend/public/api/admin/products');
    
    echo "GET Response status: " . $getResponse->status() . "\n";
    echo "GET Response body:\n";
    echo $getResponse->body() . "\n\n";
    
    // Test POST request (add product)
    echo "=== Testing POST /api/admin/products ===\n";
    
    $postData = [
        'name' => 'Test Product ' . time(),
        'description' => 'Test description',
        'price' => 99.99,
        'stock' => 10,
        'category_id' => 1,
        'brand' => 'Test Brand',
        'sku' => 'TEST-' . time(),
    ];
    
    $postResponse = \Illuminate\Support\Facades\Http::withHeaders([
        'Authorization' => 'Bearer ' . $token,
        'Accept' => 'application/json',
        'Content-Type' => 'application/json',
    ])->post('http://localhost/ecommerce-store1/backend/public/api/admin/products', $postData);
    
    echo "POST Response status: " . $postResponse->status() . "\n";
    echo "POST Response body:\n";
    echo $postResponse->body() . "\n\n";
    
} catch (Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
    echo "Stack trace:\n" . $e->getTraceAsString() . "\n";
}
