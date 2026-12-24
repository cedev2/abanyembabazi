<?php
// Run once to add new columns to an existing database:
// php backend/migrate.php
require_once 'config.php';

$columns = [
    ['SiteSettings', 'logo_url', "ALTER TABLE SiteSettings ADD COLUMN logo_url VARCHAR(255) DEFAULT NULL"],
    ['SiteSettings', 'dashboard_visits', "ALTER TABLE SiteSettings ADD COLUMN dashboard_visits INT DEFAULT 0"],
    ['Admins', 'status', "ALTER TABLE Admins ADD COLUMN status VARCHAR(20) DEFAULT 'Active'"],
];

foreach ($columns as [$table, $column, $sql]) {
    $stmt = $pdo->prepare("SELECT COUNT(*) FROM information_schema.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND LOWER(TABLE_NAME) = LOWER(?) AND LOWER(COLUMN_NAME) = LOWER(?)");
    $stmt->execute([$table, $column]);
    if ((int)$stmt->fetchColumn() === 0) {
        $pdo->exec($sql);
        echo "Added $table.$column\n";
    } else {
        echo "Exists $table.$column\n";
    }
}

// Hash any plaintext admin passwords
$admins = $pdo->query("SELECT id, password FROM Admins")->fetchAll();
foreach ($admins as $a) {
    if (password_get_info($a['password'])['algo'] === null) {
        $upd = $pdo->prepare("UPDATE Admins SET password = ? WHERE id = ?");
        $upd->execute([password_hash($a['password'], PASSWORD_DEFAULT), $a['id']]);
        echo "Hashed password for admin #{$a['id']}\n";
    }
}
echo "Migration done.\n";
?>
