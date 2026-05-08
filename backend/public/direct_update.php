<?php
require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use Illuminate\Support\Facades\DB;

echo "Updating categories...\n";
DB::table('categories')->update(['featured' => 1]);
echo "All categories are now featured\n";

echo "\nUpdating products...\n";
DB::table('products')->update(['featured' => 1]);
echo "All products are now featured\n";

echo "\nVerifying:\n";
echo "Featured categories: " . DB::table('categories')->where('featured', 1)->count() . "\n";
echo "Featured products: " . DB::table('products')->where('featured', 1)->count() . "\n";

echo "\nDone!\n";
