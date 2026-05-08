<?php

require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$app->make('Illuminate\Contracts\Console\Kernel')->bootstrap();

try {
    echo "=== Testing API Endpoints ===\n\n";
    
    // Test products endpoint
    echo "Testing GET /api/products\n";
    try {
        $response = \Illuminate\Support\Facades\Http::get('http://localhost:8000/api/products');
        echo "Status: {$response->status()}\n";
        if ($response->successful()) {
            $data = $response->json();
            echo "Success: " . ($data['success'] ?? 'false') . "\n";
            if (isset($data['data']['products'])) {
                echo "Products count: " . count($data['data']['products']) . "\n";
            }
        } else {
            echo "Response body: " . substr($response->body(), 0, 500) . "\n";
        }
    } catch (Exception $e) {
        echo "Error: " . $e->getMessage() . "\n";
    }
    
    echo "\n";
    
    // Test categories endpoint
    echo "Testing GET /api/categories\n";
    try {
        $response = \Illuminate\Support\Facades\Http::get('http://localhost:8000/api/categories');
        echo "Status: {$response->status()}\n";
        if ($response->successful()) {
            $data = $response->json();
            echo "Success: " . ($data['success'] ?? 'false') . "\n";
            if (isset($data['data']['categories'])) {
                echo "Categories count: " . count($data['data']['categories']) . "\n";
            }
        } else {
            echo "Response body: " . substr($response->body(), 0, 500) . "\n";
        }
    } catch (Exception $e) {
        echo "Error: " . $e->getMessage() . "\n";
    }
    
} catch (Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
}
