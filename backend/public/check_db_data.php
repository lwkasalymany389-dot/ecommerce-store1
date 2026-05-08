<?php
require __DIR__ . '/../vendor/autoload.php';
$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();
use Illuminate\Support\Facades\DB;

$products = DB::table('products')->get();
$categories = DB::table('categories')->get();

$output = "=== Products in Database ===\n";
foreach ($products as $prod) {
    $output .= "ID: {$prod->id}, Name EN: {$prod->name_en}, Name AR: {$prod->name_ar}, Status: {$prod->status}, Featured: {$prod->is_featured}\n";
}

$output .= "\n=== Categories in Database ===\n";
foreach ($categories as $cat) {
    $output .= "ID: {$cat->id}, Name EN: {$cat->name_en}, Name AR: {$cat->name_ar}, Status: {$cat->status}, Featured: {$cat->is_featured}\n";
}

file_put_contents(__DIR__ . '/db_data_check.txt', $output);
echo "Check db_data_check.txt\n";
