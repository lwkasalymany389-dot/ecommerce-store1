<?php
require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

echo "Adding featured column to categories table...\n";

try {
    // Check if column exists
    if (!Schema::hasColumn('categories', 'featured')) {
        Schema::table('categories', function ($table) {
            $table->boolean('featured')->default(false)->after('is_active');
        });
        echo "Featured column added successfully.\n";
    } else {
        echo "Featured column already exists.\n";
    }

    // Update first 3 categories to be featured
    DB::table('categories')
        ->whereIn('id', [1, 2, 3])
        ->update(['featured' => true]);

    echo "Updated categories 1, 2, 3 to be featured.\n";
    echo "Done!\n";
} catch (\Exception $e) {
    echo "Error: {$e->getMessage()}\n";
}
