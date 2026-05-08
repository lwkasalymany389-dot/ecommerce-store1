<?php

require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$app->make('Illuminate\Contracts\Console\Kernel')->bootstrap();

try {
    echo "=== Checking product_images Table ===\n\n";
    
    // Check if table exists
    $tables = \Illuminate\Support\Facades\DB::select("SHOW TABLES");
    $tableExists = false;
    foreach ($tables as $table) {
        foreach ($table as $value) {
            if ($value === 'product_images') {
                $tableExists = true;
                break 2;
            }
        }
    }
    
    if (!$tableExists) {
        echo "✗ product_images table does not exist\n";
    } else {
        echo "✓ product_images table exists\n\n";
        
        // Check table structure
        $columns = \Illuminate\Support\Facades\DB::select("DESCRIBE product_images");
        echo "Table structure:\n";
        foreach ($columns as $column) {
            echo "- {$column->Field} ({$column->Type})\n";
        }
        
        echo "\n";
        
        // Check if there are any records
        $count = \Illuminate\Support\Facades\DB::table('product_images')->count();
        echo "Number of records: {$count}\n\n";
        
        // Check storage directory
        $storagePath = storage_path('app/public/products');
        $publicPath = public_path('storage/products');
        
        echo "Storage path: {$storagePath}\n";
        echo "Storage exists: " . (file_exists($storagePath) ? 'Yes' : 'No') . "\n";
        echo "Storage writable: " . (is_writable($storagePath) ? 'Yes' : 'No') . "\n\n";
        
        echo "Public path: {$publicPath}\n";
        echo "Public exists: " . (file_exists($publicPath) ? 'Yes' : 'No') . "\n";
        echo "Public writable: " . (is_writable($publicPath) ? 'Yes' : 'No') . "\n\n";
        
        // Try to create directory if it doesn't exist
        if (!file_exists($storagePath)) {
            echo "Creating storage directory...\n";
            mkdir($storagePath, 0755, true);
            echo "Created: {$storagePath}\n";
        }
        
        if (!file_exists($publicPath)) {
            echo "Creating public directory...\n";
            mkdir($publicPath, 0755, true);
            echo "Created: {$publicPath}\n";
        }
    }
    
} catch (Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
    echo "Stack trace:\n" . $e->getTraceAsString() . "\n";
}
