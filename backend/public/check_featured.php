<?php
require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Models\Category;

echo "=== Featured Categories ===\n";
$categories = Category::where('featured', true)->active()->get();
echo "Featured categories count: " . $categories->count() . "\n\n";

foreach ($categories as $cat) {
    echo "ID: {$cat->id}\n";
    echo "Name EN: {$cat->name_en}\n";
    echo "Name AR: {$cat->name_ar}\n";
    echo "Featured: " . ($cat->featured ? 'yes' : 'no') . "\n";
    echo "Active: " . ($cat->is_active ? 'yes' : 'no') . "\n";
    echo "Image: " . ($cat->image ?: 'no image') . "\n\n";
}

echo "\n=== All Categories ===\n";
$all = Category::all();
echo "Total categories: " . $all->count() . "\n\n";

foreach ($all as $cat) {
    echo "ID: {$cat->id}, Featured: " . ($cat->featured ? 'yes' : 'no') . ", Active: " . ($cat->is_active ? 'yes' : 'no') . "\n";
}
