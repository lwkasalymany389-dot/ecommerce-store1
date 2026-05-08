<?php
require __DIR__ . '/../vendor/autoload.php';
$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();
use Illuminate\Support\Facades\DB;

$carts = DB::table('carts')->get();

$output = "=== Carts in Database ===\n";
$output .= "Total carts: " . $carts->count() . "\n\n";

foreach ($carts as $cart) {
    $output .= "ID: {$cart->id}, User ID: {$cart->user_id}, Session ID: {$cart->session_id}, Product ID: {$cart->product_id}, Quantity: {$cart->quantity}, Price: {$cart->price}\n";
}

file_put_contents(__DIR__ . '/cart_data_check.txt', $output);
echo "Check cart_data_check.txt\n";
