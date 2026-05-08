<?php
require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use Illuminate\Support\Facades\DB;

echo "=== All Products ===\n";
$products = DB::table('products')->get();
echo "Total: " . $products->count() . "\n\n";

foreach ($products as $p) {
    $img = DB::table('product_images')->where('product_id', $p->id)->first();
    echo "ID: {$p->id}\n";
    echo "Name EN: {$p->name_en}\n";
    echo "Name AR: {$p->name_ar}\n";
    echo "Image: " . ($img->image ?? 'no image') . "\n\n";
}
