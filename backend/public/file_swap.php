<?php
require __DIR__ . '/../vendor/autoload.php';
$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();
use Illuminate\Support\Facades\DB;

$img1 = DB::table('product_images')->where('product_id', 1)->value('image');
$img7 = DB::table('product_images')->where('product_id', 7)->value('image');

$output = "BEFORE:\n";
$output .= "Product 1 (Headphones): {$img1}\n";
$output .= "Product 7 (Mouse): {$img7}\n\n";

DB::table('product_images')->where('product_id', 1)->update(['image' => $img7]);
DB::table('product_images')->where('product_id', 7)->update(['image' => $img1]);

$newImg1 = DB::table('product_images')->where('product_id', 1)->value('image');
$newImg7 = DB::table('product_images')->where('product_id', 7)->value('image');

$output .= "AFTER:\n";
$output .= "Product 1 (Headphones): {$newImg1}\n";
$output .= "Product 7 (Mouse): {$newImg7}\n";

file_put_contents(__DIR__ . '/swap_result.txt', $output);
echo "Check swap_result.txt for details\n";
