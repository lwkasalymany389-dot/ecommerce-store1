<?php

require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$app->make('Illuminate\Contracts\Console\Kernel')->bootstrap();

try {
    echo "=== Testing Admin Operations ===\n\n";
    
    // Get admin user
    $adminUser = \App\Models\User::where('role', 'admin')->first();
    
    if (!$adminUser) {
        echo "Error: No admin user found\n";
        exit;
    }
    
    echo "Admin user: {$adminUser->email}\n";
    echo "Admin ID: {$adminUser->id}\n";
    echo "Admin role: {$adminUser->role}\n\n";
    
    // Generate token
    $token = $adminUser->createToken('test')->plainTextToken;
    echo "Generated token: {$token}\n\n";
    
    // Test adding a product
    echo "=== Testing POST /api/admin/products ===\n";
    
    $data = [
        'name' => 'Test Product ' . time(),
        'description' => 'Test description',
        'price' => 99.99,
        'stock' => 10,
        'category_id' => 1,
        'brand' => 'Test Brand',
        'sku' => 'TEST-' . time(),
    ];
    
    echo "Sending data:\n";
    foreach ($data as $key => $value) {
        echo "- {$key}: {$value}\n";
    }
    
    echo "\n";
    
    // Make request
    try {
        $response = \Illuminate\Support\Facades\Http::withHeaders([
            'Authorization' => 'Bearer ' . $token,
            'Accept' => 'application/json',
        ])->post('http://localhost:8000/api/admin/products', $data);
        
        echo "Response status: " . $response->status() . "\n";
        echo "Response body:\n";
        echo $response->body() . "\n";
        
    } catch (Exception $e) {
        echo "Error: " . $e->getMessage() . "\n";
    }
    
} catch (Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
    echo "Stack trace:\n" . $e->getTraceAsString() . "\n";
}
