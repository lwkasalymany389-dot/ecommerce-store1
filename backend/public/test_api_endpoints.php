<?php
echo "Starting API endpoints test...\n";

require __DIR__ . '/../vendor/autoload.php';

echo "Loaded vendor autoload...\n";

$app = require_once __DIR__ . '/../bootstrap/app.php';
echo "Loaded app...\n";

$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

echo "Bootstrapped kernel...\n";

use App\Http\Controllers\Api\ProductController;
use Illuminate\Http\Request;

echo "Testing API endpoints...\n\n";

try {
    $controller = new ProductController();
    $request = new Request();

    // Test featured products
    echo "=== Featured Products ===\n";
    $response = $controller->featured($request);
    echo "Status: " . $response->status() . "\n";
    $content = $response->getContent();
    $data = json_decode($content, true);
    echo "Success: " . ($data['success'] ?? 'false') . "\n";
    if (isset($data['data']['products'])) {
        echo "Products count: " . count($data['data']['products']) . "\n";
        foreach ($data['data']['products'] as $p) {
            echo "- {$p['name_en']}\n";
        }
    } else {
        echo "No products data\n";
        echo "Response: " . $content . "\n";
    }
    echo "\n";

    // Test latest products
    echo "=== Latest Products ===\n";
    $response = $controller->latest($request);
    echo "Status: " . $response->status() . "\n";
    $content = $response->getContent();
    $data = json_decode($content, true);
    echo "Success: " . ($data['success'] ?? 'false') . "\n";
    if (isset($data['data']['products'])) {
        echo "Products count: " . count($data['data']['products']) . "\n";
        foreach ($data['data']['products'] as $p) {
            echo "- {$p['name_en']}\n";
        }
    } else {
        echo "No products data\n";
        echo "Response: " . $content . "\n";
    }
    echo "\n";

    // Test index (all products)
    echo "=== All Products ===\n";
    $request = new Request(['page' => 1, 'per_page' => 12]);
    $response = $controller->index($request);
    echo "Status: " . $response->status() . "\n";
    $content = $response->getContent();
    $data = json_decode($content, true);
    echo "Success: " . ($data['success'] ?? 'false') . "\n";
    if (isset($data['data']['products'])) {
        echo "Products count: " . count($data['data']['products']) . "\n";
        foreach ($data['data']['products'] as $p) {
            echo "- {$p['name_en']}\n";
        }
    } else {
        echo "No products data\n";
        echo "Response: " . $content . "\n";
    }
    echo "\n";

    echo "Done!\n";
} catch (\Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
    echo "File: " . $e->getFile() . "\n";
    echo "Line: " . $e->getLine() . "\n";
    echo "Trace:\n" . $e->getTraceAsString() . "\n";
}
