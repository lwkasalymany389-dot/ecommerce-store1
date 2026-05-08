<?php
require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Models\Category;

echo "Making categories featured...\n";

$categories = Category::all();
echo "Total categories: " . $categories->count() . "\n";

$count = 0;
foreach ($categories as $cat) {
    if (!$cat->featured) {
        $cat->featured = true;
        $cat->save();
        echo "Updated category {$cat->id} ({$cat->name_en}) to featured\n";
        $count++;
    }
}

echo "\nUpdated {$count} categories to featured\n";
echo "Done!\n";
