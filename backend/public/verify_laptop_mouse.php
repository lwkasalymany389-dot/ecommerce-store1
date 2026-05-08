<?php
require __DIR__ . '/../vendor/autoload.php';
$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();
use Illuminate\Support\Facades\DB;

$img6 = DB::table('product_images')->where('product_id', 6)->value('image');
$img7 = DB::table('product_images')->where('product_id', 7)->value('image');

$output = "Product 6 (Laptop Stand): {$img6}\n";
$output .= "Product 7 (Wireless Mouse): {$img7}\n";

file_put_contents(__DIR__ . '/laptop_mouse_result.txt', $output);
echo "Check laptop_mouse_result.txt\n";
