<?php
require __DIR__ . '/../vendor/autoload.php';
$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();
use Illuminate\Support\Facades\DB;

$products = DB::table('products')->select('id', 'name_en', 'status', 'is_active', 'is_featured')->get();
$categories = DB::table('categories')->select('id', 'name_en', 'is_active', 'featured', 'is_featured')->get();

$output = "=== Products Status ===\n";
foreach ($products as $prod) {
    $output .= "ID: {$prod->id}, Name: {$prod->name_en}, Status: {$prod->status}, is_active: {$prod->is_active}, is_featured: {$prod->is_featured}\n";
}

$output .= "\n=== Categories Status ===\n";
foreach ($categories as $cat) {
    $output .= "ID: {$cat->id}, Name: {$cat->name_en}, is_active: {$cat->is_active}, featured: {$cat->featured}, is_featured: {$cat->is_featured}\n";
}

file_put_contents(__DIR__ . '/active_status_check.txt', $output);
echo "Check active_status_check.txt\n";
