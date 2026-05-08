<?php
require __DIR__ . '/../vendor/autoload.php';
$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();
use App\Models\Category;

$output = "Testing Featured Categories API...\n\n";

$categories = Category::with(['children'])
    ->active()
    ->where('featured', true)
    ->ordered()
    ->limit(6)
    ->get();

$output .= "Total featured categories: " . $categories->count() . "\n\n";

foreach ($categories as $cat) {
    $output .= "ID: {$cat->id}, Name EN: {$cat->name_en}, Name AR: {$cat->name_ar}, Featured: {$cat->featured}, is_active: {$cat->is_active}\n";
}

$output .= "\nDone!\n";

file_put_contents(__DIR__ . '/categories_api_test.txt', $output);
echo "Check categories_api_test.txt\n";
