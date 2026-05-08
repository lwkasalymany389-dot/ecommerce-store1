<?php
require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Models\Category;

echo "Updating all categories to featured...\n";

$count = Category::where('featured', false)->update(['featured' => true]);
echo "Updated {$count} categories to featured\n";

echo "\nVerifying:\n";
$categories = Category::all();
foreach ($categories as $cat) {
    echo "ID {$cat->id}: Featured=" . ($cat->featured ? 'yes' : 'no') . ", Active=" . ($cat->is_active ? 'yes' : 'no') . "\n";
}

echo "\nDone!\n";
