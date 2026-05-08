<?php
require __DIR__ . '/../vendor/autoload.php';
$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();
use Illuminate\Support\Facades\DB;

$img5 = DB::table('product_images')->where('product_id', 5)->value('image');
$img8 = DB::table('product_images')->where('product_id', 8)->value('image');

$output = "Product 5 (Running Shoes): {$img5}\n";
$output .= "Product 8 (Gaming Keyboard): {$img8}\n";
$output .= "Are they different? " . ($img5 !== $img8 ? 'YES' : 'NO') . "\n";

file_put_contents(__DIR__ . '/shoes_verify.txt', $output);
echo "Check shoes_verify.txt\n";
