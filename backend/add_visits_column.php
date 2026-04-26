<?php
require_once 'config.php';

$sql = "ALTER TABLE SiteSettings ADD COLUMN IF NOT EXISTS dashboard_visits INT DEFAULT 0";

try {
    $pdo->exec($sql);
    echo "Column added successfully.\n";
} catch (PDOException $e) {
    echo "Error: " . $e->getMessage() . "\n";
}
?>
