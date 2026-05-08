<?php

// Clear composer autoload cache
$autoloadFile = __DIR__ . '/../vendor/composer/autoload_classmap.php';
if (file_exists($autoloadFile)) {
    unlink($autoloadFile);
    echo "Autoload classmap cache cleared.\n";
}

$autoloadFilesFile = __DIR__ . '/../vendor/composer/autoload_files.php';
if (file_exists($autoloadFilesFile)) {
    unlink($autoloadFilesFile);
    echo "Autoload files cache cleared.\n";
}

$autoloadStaticFile = __DIR__ . '/../vendor/composer/autoload_static.php';
if (file_exists($autoloadStaticFile)) {
    unlink($autoloadStaticFile);
    echo "Autoload static cache cleared.\n";
}

// Run composer dump-autoload
$composerPath = __DIR__ . '/../composer.phar';
if (file_exists($composerPath)) {
    echo "Running composer dump-autoload...\n";
    shell_exec('cd ' . __DIR__ . '/.. && php composer.phar dump-autoload');
    echo "Composer dump-autoload completed.\n";
} else {
    echo "composer.phar not found. Please run: composer dump-autoload manually.\n";
}

echo "\nPlease restart the Laravel server and try again.\n";
