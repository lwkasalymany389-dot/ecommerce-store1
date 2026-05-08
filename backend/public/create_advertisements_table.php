<?php

// Database configuration
$host = 'localhost';
$dbname = 'ecommerce_store';
$username = 'root';
$password = '';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8mb4", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    // Check if advertisements table exists
    $stmt = $pdo->query("SHOW TABLES LIKE 'advertisements'");
    $tableExists = $stmt->fetch();
    
    if ($tableExists) {
        echo "Table 'advertisements' already exists.\n";
        
        // Show table structure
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
        echo "Table 'advertisements' does NOT exist. Creating it now...\n";
        
        // Create the table
        $sql = "CREATE TABLE advertisements (
            id INT AUTO_INCREMENT PRIMARY KEY,
            title_ar VARCHAR(255) NOT NULL,
            title_en VARCHAR(255) NOT NULL,
            description_ar TEXT NULL,
            description_en TEXT NULL,
            image_url VARCHAR(255) NULL,
            link VARCHAR(255) NULL,
            position VARCHAR(50) DEFAULT 'home_hero',
            is_active TINYINT(1) DEFAULT 1,
            start_date DATE NULL,
            end_date DATE NULL,
            sort_order INT DEFAULT 0,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci";
        
        $pdo->exec($sql);
        echo "Table 'advertisements' created successfully!\n";
    }
    
} catch (PDOException $e) {
    echo "Error: " . $e->getMessage() . "\n";
}
