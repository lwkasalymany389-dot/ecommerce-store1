<?php
require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

echo "=== Product Images Table Structure ===\n";
$columns = Schema::getColumnListing('product_images');
print_r($columns);

echo "\n=== Sample Product Images Data ===\n";
$img = DB::table('product_images')->first();
if ($img) {
    print_r($img);
} else {
    echo "No data found\n";
}

echo "\n=== Categories Table Structure ===\n";
$columns = Schema::getColumnListing('categories');
print_r($columns);
