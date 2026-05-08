<?php

require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$app->make('Illuminate\Contracts\Console\Kernel')->bootstrap();

try {
    echo "=== Testing Simple Endpoints ===\n\n";
    
    // Test public products endpoint
    echo "=== Testing GET /api/products ===\n";
    try {
        $response = \Illuminate\Support\Facades\Http::get('http://localhost:8000/api/products');
        echo "Status: {$response->status()}\n";
        if ($response->successful()) {
            echo "Success\n";
        } else {
            echo "Response body: " . substr($response->body(), 0, 200) . "\n";
        }
    } catch (Exception $e) {
        echo "Error: " . $e->getMessage() . "\n";
    }
    
    echo "\n";
    
    // Test public categories endpoint
    echo "=== Testing GET /api/categories ===\n";
    try {
        $response = \Illuminate\Support\Facades\Http::get('http://localhost:8000/api/categories');
        echo "Status: {$response->status()}\n";
        if ($response->successful()) {
            echo "Success\n";
        } else {
            echo "Response body: " . substr($response->body(), 0, 200) . "\n";
        }
    } catch (Exception $e) {
        echo "Error: " . $e->getMessage() . "\n";
    }
    
} catch (Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
}
