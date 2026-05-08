<?php

require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$app->make('Illuminate\Contracts\Console\Kernel')->bootstrap();

try {
    echo "=== Testing DELETE Operation ===\n\n";
    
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
    
    // Get the product we created earlier (ID 20)
    echo "=== Testing DELETE /api/admin/products/20 ===\n";
    
    $deleteResponse = \Illuminate\Support\Facades\Http::withHeaders([
        'Authorization' => 'Bearer ' . $token,
        'Accept' => 'application/json',
    ])->delete('http://localhost/ecommerce-store1/backend/public/api/admin/products/20');
    
    echo "Response status: " . $deleteResponse->status() . "\n";
    echo "Response body:\n";
    echo $deleteResponse->body() . "\n\n";
    
    if ($deleteResponse->successful()) {
        echo "✓ Product deleted successfully\n";
    } else {
        echo "✗ Failed to delete product\n";
    }
    
} catch (Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
}
