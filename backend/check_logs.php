<?php

require __DIR__ . '/vendor/autoload.php';

$app = require_once __DIR__ . '/bootstrap/app.php';
$app->make(Illuminate\Contracts\Console\Kernel::class)->bootstrap();

use App\Models\ActivityLog;

$logs = ActivityLog::where('module', 'products')
    ->where('action', 'delete')
    ->get();

echo "Total delete logs for products: " . $logs->count() . "\n\n";

foreach ($logs as $log) {
    echo "Log ID: " . $log->id . "\n";
    echo "User ID: " . ($log->user_id ?? 'N/A') . "\n";
    echo "Description: " . ($log->description ?? 'N/A') . "\n";
    echo "Old Values: " . json_encode($log->old_values, JSON_PRETTY_PRINT) . "\n";
    echo "New Values: " . json_encode($log->new_values, JSON_PRETTY_PRINT) . "\n";
    echo "Created At: " . $log->created_at . "\n";
    echo "----------------------------------------\n";
}
