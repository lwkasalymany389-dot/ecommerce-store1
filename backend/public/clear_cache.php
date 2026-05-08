<?php

require __DIR__ . '/../vendor/autoload.php';

$app = require_once __DIR__ . '/../bootstrap/app.php';

try {
    // Clear application cache
    $app['cache']->flush();
    
    // Clear route cache
    $app['router']->getRoutes()->flush();
    
    // Clear config cache
    if (file_exists($app->bootstrapPath() . '/cache/config.php')) {
        unlink($app->bootstrapPath() . '/cache/config.php');
    }
    
    // Clear route cache file
    if (file_exists($app->bootstrapPath() . '/cache/routes-v7.php')) {
        unlink($app->bootstrapPath() . '/cache/routes-v7.php');
    }
    
    echo "Cache cleared successfully!\n";
    echo "Please refresh the page and try again.\n";
    
} catch (Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
}
