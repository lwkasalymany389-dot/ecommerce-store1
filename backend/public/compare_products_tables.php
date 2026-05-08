<?php

require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$app->make('Illuminate\Contracts\Console\Kernel')->bootstrap();

try {
    echo "=== Comparing Products Tables ===\n\n";
    
    // Check if tables exist
    $productsExists = \Schema::hasTable('products');
    $productsEnExists = \Schema::hasTable('products_en');
    $productsComparisonsExists = \Schema::hasTable('product_comparisons');
    
    echo "Table existence:\n";
    echo "- products: " . ($productsExists ? '✓' : '✗') . "\n";
    echo "- products_en: " . ($productsEnExists ? '✓' : '✗') . "\n";
    echo "- product_comparisons: " . ($productsComparisonsExists ? '✓' : '✗') . "\n\n";
    
    // Show products table structure
    if ($productsExists) {
        echo "=== Products Table Structure ===\n";
        $productsColumns = \DB::select("SHOW COLUMNS FROM products");
        foreach ($productsColumns as $column) {
            echo "- {$column->Field} ({$column->Type})\n";
        }
        echo "\n";
        
        echo "Products count: " . \App\Models\Product::count() . "\n\n";
    }
    
    // Show products_en table structure if exists
    if ($productsEnExists) {
        echo "=== Products_EN Table Structure ===\n";
        $productsEnColumns = \DB::select("SHOW COLUMNS FROM products_en");
        foreach ($productsEnColumns as $column) {
            echo "- {$column->Field} ({$column->Type})\n";
        }
        echo "\n";
        
        try {
            $productsEnCount = \DB::table('products_en')->count();
            echo "Products_EN count: " . $productsEnCount . "\n\n";
        } catch (Exception $e) {
            echo "Error counting products_en: " . $e->getMessage() . "\n\n";
        }
    }
    
    // Show product_comparisons table structure if exists
    if ($productsComparisonsExists) {
        echo "=== Product_Comparisons Table Structure ===\n";
        $comparisonsColumns = \DB::select("SHOW COLUMNS FROM product_comparisons");
        foreach ($comparisonsColumns as $column) {
            echo "- {$column->Field} ({$column->Type})\n";
        }
        echo "\n";
        
        try {
            $comparisonsCount = \DB::table('product_comparisons')->count();
            echo "Product_Comparisons count: " . $comparisonsCount . "\n\n";
        } catch (Exception $e) {
            echo "Error counting product_comparisons: " . $e->getMessage() . "\n\n";
        }
    }
    
    echo "=== Explanation ===\n";
    echo "1. products: Main products table with all product data (name_en, name_ar, description_en, description_ar, etc.)\n";
    echo "2. products_en: This appears to be a duplicate/backup table (should be deleted)\n";
    echo "3. product_comparisons: Stores user product comparisons for comparison feature\n\n";
    
    echo "=== Recommendation ===\n";
    if ($productsEnExists) {
        echo "✗ products_en table should be deleted (it's a duplicate)\n";
        echo "Run: DROP TABLE products_en;\n\n";
    } else {
        echo "✓ products_en table does not exist (good)\n\n";
    }
    
    if ($productsComparisonsExists) {
        echo "✓ product_comparisons table is needed for comparison feature\n\n";
    }
    
} catch (Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
}
