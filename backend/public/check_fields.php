<?php
require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use Illuminate\Support\Facades\DB;

echo "PRODUCTS TABLE:\n";
$result = DB::select("DESCRIBE products");
foreach ($result as $row) {
    echo "{$row->Field}\n";
}

echo "\nPRODUCT_IMAGES TABLE:\n";
$result = DB::select("DESCRIBE product_images");
foreach ($result as $row) {
    echo "{$row->Field}\n";
}
