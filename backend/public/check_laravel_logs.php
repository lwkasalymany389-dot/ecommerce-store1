<?php

require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';
$app->make('Illuminate\Contracts\Console\Kernel')->bootstrap();

try {
    echo "=== Laravel Logs ===\n\n";
    
    $logPath = storage_path('logs/laravel.log');
    
    if (file_exists($logPath)) {
        // Read last 50 lines of log
        $lines = file($logPath);
        $lastLines = array_slice($lines, -50);
        
        echo "Last 50 lines from laravel.log:\n";
        echo str_repeat("-", 80) . "\n";
        foreach ($lastLines as $line) {
            echo $line;
        }
    } else {
        echo "Laravel log file not found at: {$logPath}\n";
    }
    
} catch (Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
}
