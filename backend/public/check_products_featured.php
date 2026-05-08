<?php
require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Models\Product;

echo "=== Featured Products ===\n";
$products = Product::where('featured', true)->active()->get();
echo "Featured products count: " . $products->count() . "\n\n";

foreach ($products as $p) {
    echo "ID: {$p->id}\n";
    echo "Name EN: {$p->name_en}\n";
    echo "Name AR: {$p->name_ar}\n";
    echo "Featured: " . ($p->featured ? 'yes' : 'no') . "\n";
    echo "Status: {$p->status}\n";
    echo "Images count: " . $p->images->count() . "\n\n";
}

echo "\n=== All Products ===\n";
$all = Product::all();
echo "Total products: " . $all->count() . "\n\n";

foreach ($all as $p) {
    echo "ID: {$p->id}, Featured: " . ($p->featured ? 'yes' : 'no') . ", Status: {$p->status}\n";
}
