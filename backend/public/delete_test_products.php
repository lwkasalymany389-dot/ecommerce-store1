<?php

require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$app->make('Illuminate\Contracts\Console\Kernel')->bootstrap();

try {
    echo "=== Deleting Test Products ===\n\n";
    
    // Delete test products
    $deleted = \App\Models\Product::where('name_en', 'like', 'Test Product%')->delete();
    
    echo "Deleted {$deleted} test products.\n";
    echo "\nOperation completed successfully.\n";
    
} catch (Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
    echo "Stack trace:\n" . $e->getTraceAsString() . "\n";
}
