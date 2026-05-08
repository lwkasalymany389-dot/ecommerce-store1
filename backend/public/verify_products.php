<?php

// Database configuration
$host = 'localhost';
$dbname = 'ecommerce_store';
$username = 'root';
$password = '';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8mb4", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    // Check if products table exists
    $stmt = $pdo->query("SHOW TABLES LIKE 'products'");
    $tableExists = $stmt->fetch();
    
    if ($tableExists) {
        echo "Table 'products' exists.\n";
        
        // Count products
        $stmt = $pdo->query("SELECT COUNT(*) as count FROM products");
        $count = $stmt->fetch(PDO::FETCH_ASSOC);
        echo "Total products: {$count['count']}\n";
        
        // Show sample products
        $stmt = $pdo->query("SELECT id, name, price, is_active FROM products LIMIT 5");
        $products = $stmt->fetchAll(PDO::FETCH_ASSOC);
        echo "\nSample products:\n";
        foreach ($products as $product) {
            echo "- ID: {$product['id']}, Name: {$product['name']}, Price: {$product['price']}, Active: {$product['is_active']}\n";
        }
        
    } else {
        echo "Table 'products' does NOT exist.\n";
    }
    
} catch (PDOException $e) {
    echo "Error: " . $e->getMessage() . "\n";
}
