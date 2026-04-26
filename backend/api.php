<?php
require_once 'config.php';

header('Content-Type: application/json');

$method = $_SERVER['REQUEST_METHOD'];
$path = isset($_GET['path']) ? $_GET['path'] : '';
$parts = explode('/', trim($path, '/'));
$entity = $parts[0] ?? '';
$id = $_GET['id'] ?? ($parts[1] ?? null);

// Whitelist of valid entities (matching database.sql)
$allowed_entities = [
    'BlogPost',
    'Donation',
    'Event',
    'PartnerApplication',
    'Project',
    'SiteSettings',
    'Staff',
    'Testimonial',
    'VolunteerApplication',
    'Admins'
];

if (!in_array($entity, $allowed_entities)) {
    http_response_code(404);
    echo json_encode(["error" => "Entity not found: $entity"]);
    exit;
}

$table = $entity;

// Helper to get actual columns for a table
function getTableColumns($pdo, $table) {
    $stmt = $pdo->prepare("DESCRIBE $table");
    $stmt->execute();
    return $stmt->fetchAll(PDO::FETCH_COLUMN);
}

try {
    $columns = getTableColumns($pdo, $table);

    switch ($method) {
        case 'GET':
            if ($id) {
                $stmt = $pdo->prepare("SELECT * FROM $table WHERE id = ?");
                $stmt->execute([$id]);
                $result = $stmt->fetch();
                echo json_encode($result ? $result : ["error" => "Record not found"]);
            } else {
                $query = "SELECT * FROM $table";

                if ($entity == 'SiteSettings') {
                    $query = "SELECT * FROM $table LIMIT 1";
                    $stmt = $pdo->query($query);
                    echo json_encode($stmt->fetchAll());
                    exit;
                }

                if (isset($_GET['sort'])) {
                    $sort = $_GET['sort'];
                    $dir = 'ASC';
                    if (strpos($sort, '-') === 0) {
                        $sort = substr($sort, 1);
                        $dir = 'DESC';
                    }
                    $sort = preg_replace('/[^a-zA-Z0-9_]/', '', $sort);
                    if (in_array($sort, $columns)) {
                        $query .= " ORDER BY $sort $dir";
                    }
                }

                if (isset($_GET['limit'])) {
                    $limit = (int)$_GET['limit'];
                    $query .= " LIMIT $limit";
                }

                $stmt = $pdo->query($query);
                echo json_encode($stmt->fetchAll());
            }
            break;

        case 'POST':
            $data = json_decode(file_get_contents('php://input'), true);
            if (!$data) {
                http_response_code(400);
                echo json_encode(["error" => "Invalid JSON input"]);
                exit;
            }

            // Sanitize data — only keep valid columns
            $data = array_intersect_key($data, array_flip($columns));
            unset($data['id']);

            if (empty($data)) {
                http_response_code(400);
                echo json_encode(["error" => "No valid data provided"]);
                exit;
            }

            $fields = array_keys($data);
            $placeholders = array_fill(0, count($fields), '?');

            $sql = "INSERT INTO $table (" . implode(', ', $fields) . ") VALUES (" . implode(', ', $placeholders) . ")";
            $stmt = $pdo->prepare($sql);
            $stmt->execute(array_values($data));

            echo json_encode(["success" => true, "id" => $pdo->lastInsertId()]);
            break;

        case 'PUT':
            if (!$id) {
                http_response_code(400);
                echo json_encode(["error" => "ID required for update"]);
                exit;
            }
            $data = json_decode(file_get_contents('php://input'), true);
            if (!$data) {
                http_response_code(400);
                echo json_encode(["error" => "Invalid JSON input"]);
                exit;
            }

            // Sanitize data — only keep valid columns
            $data = array_intersect_key($data, array_flip($columns));
            unset($data['id']);

            if (empty($data)) {
                echo json_encode(["success" => true, "message" => "No changes needed"]);
                exit;
            }

            $fields = array_map(function($f) { return "$f = ?"; }, array_keys($data));
            $sql = "UPDATE $table SET " . implode(', ', $fields) . " WHERE id = ?";
            $stmt = $pdo->prepare($sql);
            $params = array_values($data);
            $params[] = $id;
            $stmt->execute($params);

            echo json_encode(["success" => true]);
            break;

        case 'DELETE':
            if (!$id) {
                http_response_code(400);
                echo json_encode(["error" => "ID required for deletion"]);
                exit;
            }
            $stmt = $pdo->prepare("DELETE FROM $table WHERE id = ?");
            $stmt->execute([$id]);
            echo json_encode(["success" => true]);
            break;

        default:
            http_response_code(405);
            echo json_encode(["error" => "Method not allowed"]);
            break;
    }

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(["error" => "Database error", "message" => $e->getMessage()]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["error" => "Server error", "message" => $e->getMessage()]);
}
?>
