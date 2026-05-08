<?php

require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';

try {
    $pdo = $app->make('Illuminate\Database\Capsule\Manager')->getConnection()->getPdo();
    
    // Check if advertisements table exists
    $stmt = $pdo->query("SHOW TABLES LIKE 'advertisements'");
    $tableExists = $stmt->fetch();
    
    if ($tableExists) {
        echo "Table 'advertisements' exists.\n";
        
        // Check table structure
        $stmt = $pdo->query("DESCRIBE advertisements");
        $columns = $stmt->fetchAll(PDO::FETCH_ASSOC);
        echo "\nTable structure:\n";
        foreach ($columns as $column) {
            echo "- {$column['Field']} ({$column['Type']})\n";
        }
        
        // Count records
        $stmt = $pdo->query("SELECT COUNT(*) as count FROM advertisements");
        $count = $stmt->fetch(PDO::FETCH_ASSOC);
        echo "\nTotal records: {$count['count']}\n";
        
    } else {
        echo "Table 'advertisements' does NOT exist.\n";
        echo "You need to run the migration: php artisan migrate\n";
    }
    
} catch (Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
}
