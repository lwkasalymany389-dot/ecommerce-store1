<?php

// Database configuration
$host = 'localhost';
$dbname = 'ecommerce_store';
$username = 'root';
$password = '';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8mb4", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    // Fetch advertisements
    $stmt = $pdo->query("SELECT id, title_ar, title_en, image_url, link, position, is_active FROM advertisements");
    $advertisements = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    header('Content-Type: application/json');
    echo json_encode([
        'success' => true,
        'count' => count($advertisements),
        'advertisements' => $advertisements
    ], JSON_PRETTY_PRINT);
    
} catch (PDOException $e) {
    header('Content-Type: application/json');
    echo json_encode([
        'success' => false,
        'error' => $e->getMessage()
    ], JSON_PRETTY_PRINT);
}
