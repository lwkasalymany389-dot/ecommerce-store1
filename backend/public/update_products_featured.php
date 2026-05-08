<?php
require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Models\Product;
use App\Models\Category;

echo "Updating products and categories to featured...\n";

// Update products
$count = Product::where('featured', false)->update(['featured' => true]);
echo "Updated {$count} products to featured\n";

// Update categories
$count = Category::where('featured', false)->update(['featured' => true]);
echo "Updated {$count} categories to featured\n";

echo "\nVerifying:\n";
echo "Featured products: " . Product::where('featured', true)->count() . "\n";
echo "Featured categories: " . Category::where('featured', true)->count() . "\n";

echo "\nDone!\n";
