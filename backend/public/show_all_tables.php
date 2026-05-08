<?php

require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$app->make('Illuminate\Contracts\Console\Kernel')->bootstrap();

try {
    echo "=== All Tables in Database ===\n\n";
    
    // Get all tables
    $tables = \DB::select("SHOW TABLES");
    $databaseName = \DB::getDatabaseName();
    
    foreach ($tables as $table) {
        $tableName = $table->{'Tables_in_' . $databaseName};
        echo "- {$tableName}\n";
    }
    
    echo "\n=== Total Tables ===\n";
    echo "Total: " . count($tables) . " tables\n";
    
    echo "\n=== Standard Laravel Tables ===\n";
    $standardTables = [
        'users',
        'migrations',
        'password_resets',
        'failed_jobs',
        'personal_access_tokens',
    ];
    
    foreach ($standardTables as $table) {
        $exists = \Schema::hasTable($table);
        echo "- {$table}: " . ($exists ? '✓' : '✗') . "\n";
    }
    
    echo "\n=== E-commerce Tables ===\n";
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
    ];
    
    foreach ($ecommerceTables as $table) {
        $exists = \Schema::hasTable($table);
        echo "- {$table}: " . ($exists ? '✓' : '✗') . "\n";
    }
    
} catch (Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
}
