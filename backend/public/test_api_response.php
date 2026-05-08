<?php
require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Http\Controllers\Api\CategoryController;
use App\Http\Controllers\Api\ProductController;
use Illuminate\Http\Request;

echo "=== Testing Category Featured API ===\n";
$catController = new CategoryController();
$request = new Request();
$response = $catController->featured($request);
echo "Status: " . $response->status() . "\n";
$content = $response->getContent();
echo "Response: " . substr($content, 0, 500) . "...\n";

echo "\n=== Testing Product Featured API ===\n";
$prodController = new ProductController();
$response = $prodController->featured($request);
echo "Status: " . $response->status() . "\n";
$content = $response->getContent();
echo "Response: " . substr($content, 0, 500) . "...\n";
