<?php
require __DIR__ . '/../vendor/autoload.php';
$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();
use Illuminate\Support\Facades\DB;

$products = DB::table('products')->get()->first();
$categories = DB::table('categories')->get()->first();

$output = "=== Products Table Columns ===\n";
if ($products) {
    foreach ($products as $key => $value) {
        $output .= "{$key}: {$value}\n";
    }
}

$output .= "\n=== Categories Table Columns ===\n";
if ($categories) {
    foreach ($categories as $key => $value) {
        $output .= "{$key}: {$value}\n";
    }
}

file_put_contents(__DIR__ . '/schema_check.txt', $output);
echo "Check schema_check.txt\n";
