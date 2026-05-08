<?php
require __DIR__ . '/../vendor/autoload.php';
$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();
use Illuminate\Support\Facades\DB;

$img2 = DB::table('product_images')->where('product_id', 2)->value('image');
$img9 = DB::table('product_images')->where('product_id', 9)->value('image');

$output = "BEFORE:\n";
$output .= "Product 2 (Smart Watch): {$img2}\n";
$output .= "Product 9 (Yoga Mat): {$img9}\n\n";

DB::table('product_images')->where('product_id', 2)->update(['image' => $img9]);
DB::table('product_images')->where('product_id', 9)->update(['image' => $img2]);

$newImg2 = DB::table('product_images')->where('product_id', 2)->value('image');
$newImg9 = DB::table('product_images')->where('product_id', 9)->value('image');

$output .= "AFTER:\n";
$output .= "Product 2 (Smart Watch): {$newImg2}\n";
$output .= "Product 9 (Yoga Mat): {$newImg9}\n";

file_put_contents(__DIR__ . '/swap_yoga_watch_result.txt', $output);
echo "Done! Check swap_yoga_watch_result.txt\n";
