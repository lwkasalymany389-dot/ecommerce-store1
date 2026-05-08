<?php
require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use Illuminate\Support\Facades\DB;

$products = DB::table('products')->get();
echo "Products count: " . $products->count() . "\n";

foreach ($products as $p) {
    echo "ID: {$p->id}, Name: {$p->name_en}\n";
}

$images = DB::table('product_images')->get();
echo "\nProduct images count: " . $images->count() . "\n";
