<?php
require __DIR__ . '/../vendor/autoload.php';
$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();
use Illuminate\Support\Facades\DB;

$categories = DB::table('categories')->get();
$products = DB::table('products')->get();

$output = "=== Categories in Database ===\n";
foreach ($categories as $cat) {
    $output .= "ID: {$cat->id}, Name EN: {$cat->name_en}, Name AR: {$cat->name_ar}, Image: {$cat->image}, Featured: {$cat->is_featured}\n";
}

$output .= "\n=== Products in Database ===\n";
foreach ($products as $prod) {
    $output .= "ID: {$prod->id}, Name EN: {$prod->name_en}, Name AR: {$prod->name_ar}, Category ID: {$prod->category_id}, Featured: {$prod->is_featured}\n";
}

file_put_contents(__DIR__ . '/categories_products_check.txt', $output);
echo "Check categories_products_check.txt\n";
