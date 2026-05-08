<?php

require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$app->make('Illuminate\Contracts\Console\Kernel')->bootstrap();

try {
    echo "=== Database Cleanup Tool ===\n\n";
    
    // Get all tables
    $tables = \DB::select("SHOW TABLES");
    $databaseName = \DB::getDatabaseName();
    
    $allTables = [];
    foreach ($tables as $table) {
        $tableName = $table->{'Tables_in_' . $databaseName};
        $allTables[] = $tableName;
    }
    
    echo "All tables in database:\n";
    foreach ($allTables as $table) {
        echo "- {$table}\n";
    }
    
    echo "\n=== Identifying Fake/Duplicate Tables ===\n";
    
    // Standard Laravel tables (keep these)
    $standardTables = [
        'users',
        'migrations',
        'password_resets',
        'failed_jobs',
        'personal_access_tokens',
    ];
    
    // E-commerce tables (keep these)
    $ecommerceTables = [
        'products',
        'categories',
        'orders',
        'order_items',
        'carts',
        'wishlists',
        'reviews',
        'coupons',
        'notifications',
        'product_images',
        'product_variants',
        'inventory_movements',
        'product_analytics',
        'product_comparisons',
        'loyalty_points',
        'loyalty_transactions',
        'referrals',
        'activity_logs',
        'backups',
        'payment_gateways',
        'email_templates',
        'shipping_methods',
        'chats',
        'chat_messages',
        'roles',
        'permissions',
        'role_user',
        'permission_role',
        'settings',
        'sessions',
    ];
    
    $tablesToKeep = array_merge($standardTables, $ecommerceTables);
    
    // Find tables to delete
    $tablesToDelete = [];
    foreach ($allTables as $table) {
        if (!in_array($table, $tablesToKeep)) {
            $tablesToDelete[] = $table;
        }
    }
    
    echo "\nTables to delete (fake/duplicate):\n";
    if (count($tablesToDelete) > 0) {
        foreach ($tablesToDelete as $table) {
            echo "- {$table}\n";
        }
    } else {
        echo "No fake/duplicate tables found.\n";
    }
    
    echo "\n=== Deleting Tables ===\n";
    
    $deletedCount = 0;
    foreach ($tablesToDelete as $table) {
        try {
            \Schema::dropIfExists($table);
            echo "✓ Deleted: {$table}\n";
            $deletedCount++;
        } catch (Exception $e) {
            echo "✗ Failed to delete {$table}: " . $e->getMessage() . "\n";
        }
    }
    
    echo "\n=== Summary ===\n";
    echo "Deleted tables: {$deletedCount}\n";
    echo "Remaining tables: " . (count($allTables) - $deletedCount) . "\n";
    
} catch (Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
}
