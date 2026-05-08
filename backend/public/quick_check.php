<?php
require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use Illuminate\Support\Facades\DB;

echo "PRODUCTS:\n";
$products = DB::table('products')->limit(3)->get();
foreach ($products as $p) {
    $img = DB::table('product_images')->where('product_id', $p->id)->first();
    echo "ID {$p->id}: " . ($img ? $img->image_path : 'NO IMAGE') . "\n";
}

echo "\nCATEGORIES:\n";
$categories = DB::table('categories')->limit(3)->get();
foreach ($categories as $c) {
    echo "ID {$c->id}: " . ($c->image ?: 'NO IMAGE') . "\n";
}
