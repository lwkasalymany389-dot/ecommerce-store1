<?php
require __DIR__ . '/../vendor/autoload.php';
$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();
use Illuminate\Support\Facades\DB;

$img1 = DB::table('product_images')->where('product_id', 1)->value('image');
$img7 = DB::table('product_images')->where('product_id', 7)->value('image');

echo "Product 1: {$img1}\n";
echo "Product 7: {$img7}\n";

DB::table('product_images')->where('product_id', 1)->update(['image' => $img7]);
DB::table('product_images')->where('product_id', 7)->update(['image' => $img1]);

echo "\nSwapped!\n";
