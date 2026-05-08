<?php
require __DIR__ . '/../vendor/autoload.php';
$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();
use Illuminate\Support\Facades\DB;

$products = DB::table('products')->get();
$output = "=== All Product Images After Adding Remaining Images ===\n\n";

foreach ($products as $p) {
    $img = DB::table('product_images')->where('product_id', $p->id)->value('image');
    $output .= "Product {$p->id} ({$p->name_en}): {$img}\n";
}

file_put_contents(__DIR__ . '/remaining_result.txt', $output);
echo "Check remaining_result.txt\n";
