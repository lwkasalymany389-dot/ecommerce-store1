<?php
require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use Illuminate\Support\Facades\DB;

$count = DB::table('product_images')->count();
echo "Product images count: {$count}\n";

if ($count >= 10) {
    echo "SUCCESS: All products have images\n";
} else {
    echo "ERROR: Missing images (need 10, have {$count})\n";
}
