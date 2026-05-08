<?php
require __DIR__ . '/../vendor/autoload.php';
$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();
use Illuminate\Support\Facades\DB;

$img = DB::table('product_images')->where('product_id', 10)->value('image');
file_put_contents(__DIR__ . '/book_image.txt', $img);
echo "Check book_image.txt\n";
