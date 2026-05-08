<?php
require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use Illuminate\Support\Facades\DB;

$count = DB::table('product_images')->count();
echo "Total product images: {$count}\n";

if ($count == 10) {
    echo "All products have images\n";
} else {
    echo "Missing images\n";
}
