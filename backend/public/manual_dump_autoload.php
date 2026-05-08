<?php

// Manually regenerate autoload files
$autoloadFiles = [
    __DIR__ . '/../vendor/composer/autoload_classmap.php',
    __DIR__ . '/../vendor/composer/autoload_files.php',
    __DIR__ . '/../vendor/composer/autoload_static.php',
    __DIR__ . '/../vendor/composer/autoload_namespaces.php',
    __DIR__ . '/../vendor/composer/autoload_psr4.php',
];

foreach ($autoloadFiles as $file) {
    if (file_exists($file)) {
        unlink($file);
        echo "Deleted: $file\n";
    }
}

echo "\nAutoload files deleted successfully.\n";
echo "Please run: composer dump-autoload in the backend directory.\n";
echo "Then restart the Laravel server.\n";
