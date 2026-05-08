<?php

require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$app->make('Illuminate\Contracts\Console\Kernel')->bootstrap();

try {
    $productCount = \App\Models\Product::count();
    $firstProduct = \App\Models\Product::first();
    
    echo "=== Products in Database ===\n";
    echo "Total products: " . $productCount . "\n\n";
    
    if ($firstProduct) {
        echo "First product details:\n";
        echo "- ID: " . $firstProduct->id . "\n";
        echo "- Name (EN): " . $firstProduct->name_en . "\n";
        echo "- Name (AR): " . $firstProduct->name_ar . "\n";
        echo "- Price: " . $firstProduct->price . "\n";
        echo "- Quantity: " . $firstProduct->quantity . "\n";
        echo "- Status: " . $firstProduct->status . "\n";
        echo "- Created at: " . $firstProduct->created_at . "\n";
    } else {
        echo "No products found in database.\n";
    }
    
    echo "\n=== Conclusion ===\n";
    if ($productCount > 0) {
        echo "The products in the database are REAL (stored in actual database).\n";
        echo "They are not mock data.\n";
    } else {
        echo "No products in database.\n";
    }
    
} catch (Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
}
