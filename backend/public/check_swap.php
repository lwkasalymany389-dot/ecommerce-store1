<?php
require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use Illuminate\Support\Facades\DB;

$headphones = DB::table('products')->where('id', 1)->first();
$mouse = DB::table('products')->where('id', 7)->first();

$headphonesImg = DB::table('product_images')->where('product_id', 1)->first();
$mouseImg = DB::table('product_images')->where('product_id', 7)->first();

echo "Product 1 ({$headphones->name_en}): {$headphonesImg->image}\n";
echo "Product 7 ({$mouse->name_en}): {$mouseImg->image}\n";
