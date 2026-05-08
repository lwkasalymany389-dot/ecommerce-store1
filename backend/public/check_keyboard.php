<?php
require __DIR__ . '/../vendor/autoload.php';
$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();
use Illuminate\Support\Facades\DB;

$img = DB::table('product_images')->where('product_id', 8)->value('image');
file_put_contents(__DIR__ . '/keyboard_image.txt', $img);
echo "Check keyboard_image.txt\n";
