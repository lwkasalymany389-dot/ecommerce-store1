<?php

require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$app->make('Illuminate\Contracts\Console\Kernel')->bootstrap();

try {
    echo "=== Direct Product Controller Test ===\n\n";
    
    // Get admin user
    $adminUser = \App\Models\User::where('role', 'admin')->first();
    
    if (!$adminUser) {
        echo "Error: No admin user found\n";
        exit;
    }
    
    echo "Admin user: {$adminUser->email}\n";
    echo "Admin ID: {$adminUser->id}\n\n";
    
    // Simulate request
    $request = new \Illuminate\Http\Request([
        'name' => 'Test Product ' . time(),
        'description' => 'Test description',
        'price' => 99.99,
        'stock' => 10,
        'category_id' => 1,
        'brand' => 'Test Brand',
        'sku' => 'TEST-' . time(),
    ]);
    
    // Set user in request
    $request->setUserResolver(function () use ($adminUser) {
        return $adminUser;
    });
    
    echo "=== Testing ProductController->store() ===\n";
    echo "Request data:\n";
    foreach ($request->all() as $key => $value) {
        echo "- {$key}: {$value}\n";
    }
    
    echo "\n";
    
    // Call controller directly
    $controller = new \App\Http\Controllers\Api\ProductController();
    
    try {
        $response = $controller->store($request);
        
        echo "Success!\n";
        echo "Response:\n";
        echo json_encode($response->getData(), JSON_PRETTY_PRINT) . "\n";
        
    } catch (\Illuminate\Validation\ValidationException $e) {
        echo "Validation Error:\n";
        echo json_encode($e->errors(), JSON_PRETTY_PRINT) . "\n";
    } catch (\Exception $e) {
        echo "Error: " . $e->getMessage() . "\n";
        echo "File: " . $e->getFile() . ":" . $e->getLine() . "\n";
        echo "Stack trace:\n" . $e->getTraceAsString() . "\n";
    }
    
} catch (Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
    echo "Stack trace:\n" . $e->getTraceAsString() . "\n";
}
