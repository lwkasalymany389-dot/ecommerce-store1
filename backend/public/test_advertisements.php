<?php

require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';

try {
    $pdo = $app->make('Illuminate\Database\Capsule\Manager')->getConnection()->getPdo();
    
    // Check if advertisements table exists
    $stmt = $pdo->query("SHOW TABLES LIKE 'advertisements'");
    $tableExists = $stmt->fetch();
    
    $result = [];
    
    if ($tableExists) {
        $result['table_exists'] = true;
        
        // Check table structure
        $stmt = $pdo->query("DESCRIBE advertisements");
        $columns = $stmt->fetchAll(PDO::FETCH_ASSOC);
        $result['columns'] = $columns;
        
        // Count records
        $stmt = $pdo->query("SELECT COUNT(*) as count FROM advertisements");
        $count = $stmt->fetch(PDO::FETCH_ASSOC);
        $result['record_count'] = $count['count'];
        
    } else {
        $result['table_exists'] = false;
    }
    
    header('Content-Type: application/json');
    echo json_encode($result, JSON_PRETTY_PRINT);
    
} catch (Exception $e) {
    header('Content-Type: application/json');
    echo json_encode(['error' => $e->getMessage()]);
}
