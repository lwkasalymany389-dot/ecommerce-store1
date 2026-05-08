<?php

require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$app->make('Illuminate\Contracts\Console\Kernel')->bootstrap();

try {
    echo "=== Testing Admin Products Endpoint ===\n\n";
    
    // Check if admin user exists
    $adminUser = \App\Models\User::where('role', 'admin')->first();
    
    if ($adminUser) {
        echo "Admin user found:\n";
        echo "- ID: {$adminUser->id}\n";
        echo "- Name: {$adminUser->name}\n";
        echo "- Email: {$adminUser->email}\n";
        echo "- Role: {$adminUser->role}\n";
        
        // Generate token for admin user
        $token = $adminUser->createToken('admin-test')->plainTextToken;
        echo "\nGenerated token: {$token}\n";
        
        echo "\n=== Testing API Endpoint ===\n";
        echo "Use this token in your frontend localStorage:\n";
        echo "localStorage.setItem('token', '{$token}')\n";
        
        echo "\n=== Endpoint URL ===\n";
        echo "POST http://localhost:8000/api/admin/products\n";
        
        echo "\n=== Required Fields ===\n";
        echo "- name (string, required)\n";
        echo "- description (string, nullable)\n";
        echo "- price (numeric, required)\n";
        echo "- stock (integer, required)\n";
        echo "- category_id (integer, nullable)\n";
        echo "- brand (string, nullable)\n";
        echo "- sku (string, nullable)\n";
        echo "- image (file, nullable)\n";
        
    } else {
        echo "No admin user found in database.\n";
        echo "\nPlease create an admin user:\n";
        echo "UPDATE users SET role = 'admin' WHERE email = 'your-email@example.com';\n";
    }
    
} catch (Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
    echo "Stack trace:\n" . $e->getTraceAsString() . "\n";
}
