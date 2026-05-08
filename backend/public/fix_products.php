<?php
require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

echo "Fixing products table...\n\n";

try {
    // Check if track_quantity column exists
    if (!Schema::hasColumn('products', 'track_quantity')) {
        Schema::table('products', function ($table) {
            $table->boolean('track_quantity')->default(false)->after('quantity');
        });
        echo "Added track_quantity column to products table.\n";
    } else {
        echo "track_quantity column already exists.\n";
    }

    // Update all products to set track_quantity to false
    DB::table('products')->update(['track_quantity' => false]);
    echo "Updated all products to set track_quantity = false.\n";

    echo "\nDone!\n";
} catch (\Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
    echo "File: " . $e->getFile() . "\n";
    echo "Line: " . $e->getLine() . "\n";
}
