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

// ---------- Auth helpers ----------
function b64url_encode($data) {
    return rtrim(strtr(base64_encode($data), '+/', '-_'), '=');
}
function b64url_decode($data) {
    return base64_decode(strtr($data, '-_', '+/'));
}
function makeToken($sub, $role) {
    $payload = b64url_encode(json_encode(['sub' => $sub, 'role' => $role, 'exp' => time() + AUTH_TOKEN_TTL]));
    $sig = b64url_encode(hash_hmac('sha256', $payload, AUTH_SECRET, true));
    return $payload . '.' . $sig;
}
function getBearerToken() {
    if (!empty($_SERVER['HTTP_X_AUTH_TOKEN'])) {
        return $_SERVER['HTTP_X_AUTH_TOKEN'];
    }
    $header = $_SERVER['HTTP_AUTHORIZATION'] ?? '';
    if ($header === '' && function_exists('apache_request_headers')) {
        $headers = apache_request_headers();
        foreach ($headers as $k => $v) {
            if (strtolower($k) === 'authorization') { $header = $v; break; }
        }
    }
    if (preg_match('/Bearer\s+(.+)/i', $header, $m)) {
        return trim($m[1]);
    }
    return null;
}
function verifyToken() {
    $token = getBearerToken();
    if (!$token || strpos($token, '.') === false) return null;
    [$payload, $sig] = explode('.', $token, 2);
    $expected = b64url_encode(hash_hmac('sha256', $payload, AUTH_SECRET, true));
    if (!hash_equals($expected, $sig)) return null;
    $data = json_decode(b64url_decode($payload), true);
    if (!is_array($data) || ($data['exp'] ?? 0) < time()) return null;
    return $data;
}
function requireAuth($roles = null) {
    $auth = verifyToken();
    if (!$auth) {
        http_response_code(401);
        echo json_encode(['error' => 'Unauthorized', 'message' => 'Login required']);
        exit;
    }
    if ($roles && !in_array($auth['role'] ?? '', $roles, true)) {
        http_response_code(403);
        echo json_encode(['error' => 'Forbidden', 'message' => 'Not enough permission']);
        exit;
    }
    return $auth;
}
function verifyPassword($input, $stored) {
    if (password_get_info($stored)['algo'] !== null) {
        return password_verify($input, $stored);
    }
    return hash_equals((string)$stored, (string)$input); // legacy plaintext
}
function publicAdmin($row) {
    unset($row['password']);
    return $row;
}
function resolveTableName($pdo, $name) {
    $stmt = $pdo->prepare("SELECT TABLE_NAME FROM information_schema.TABLES WHERE TABLE_SCHEMA = DATABASE() AND LOWER(TABLE_NAME) = LOWER(?) LIMIT 1");
    $stmt->execute([$name]);
    $real = $stmt->fetchColumn();
    return $real ?: null;
}

// ---------- Auth endpoints ----------
if ($entity === 'Auth') {
    $action = $parts[1] ?? '';
    $body = json_decode(file_get_contents('php://input'), true) ?: [];

    if ($method === 'POST' && $action === 'login') {
        $email = trim($body['email'] ?? '');
        $password = (string)($body['password'] ?? '');
        $adminTable = resolveTableName($pdo, 'Admins');
        $stmt = $pdo->prepare("SELECT * FROM `$adminTable` WHERE LOWER(email) = LOWER(?) LIMIT 1");
        $stmt->execute([$email]);
        $admin = $stmt->fetch();
        if (!$admin || !verifyPassword($password, $admin['password'])) {
            http_response_code(401);
            echo json_encode(['error' => 'Invalid email or password']);
            exit;
        }
        if (($admin['status'] ?? 'Active') === 'Deactivated') {
            http_response_code(403);
            echo json_encode(['error' => 'Your account has been deactivated by the system administrator.']);
            exit;
        }
        // Upgrade legacy plaintext password to a hash
        if (password_get_info($admin['password'])['algo'] === null) {
            $upd = $pdo->prepare("UPDATE `$adminTable` SET password = ? WHERE id = ?");
            $upd->execute([password_hash($password, PASSWORD_DEFAULT), $admin['id']]);
        }
        echo json_encode([
            'token' => makeToken($admin['id'], 'admin'),
            'user' => publicAdmin($admin)
        ]);
        exit;
    }

    if ($method === 'POST' && $action === 'dev-login') {
        $username = (string)($body['username'] ?? '');
        $password = (string)($body['password'] ?? '');
        if (hash_equals(DEV_USER, $username) && hash_equals(DEV_PASS, $password)) {
            echo json_encode(['token' => makeToken(0, 'dev'), 'user' => ['role' => 'dev']]);
        } else {
            http_response_code(401);
            echo json_encode(['error' => 'Invalid developer credentials']);
        }
        exit;
    }

    if ($method === 'POST' && $action === 'change-password') {
        $auth = requireAuth(['admin']);
        $current = (string)($body['current'] ?? '');
        $newPass = (string)($body['new'] ?? '');
        if (strlen($newPass) < 6) {
            http_response_code(400);
            echo json_encode(['error' => 'Password must be at least 6 characters.']);
            exit;
        }
        $adminTable = resolveTableName($pdo, 'Admins');
        $stmt = $pdo->prepare("SELECT * FROM `$adminTable` WHERE id = ?");
        $stmt->execute([$auth['sub']]);
        $admin = $stmt->fetch();
        if (!$admin || !verifyPassword($current, $admin['password'])) {
            http_response_code(400);
            echo json_encode(['error' => 'Current password is incorrect.']);
            exit;
        }
        $upd = $pdo->prepare("UPDATE `$adminTable` SET password = ? WHERE id = ?");
        $upd->execute([password_hash($newPass, PASSWORD_DEFAULT), $admin['id']]);
        echo json_encode(['success' => true]);
        exit;
    }

    http_response_code(404);
    echo json_encode(['error' => 'Auth action not found']);
    exit;
}

if ($entity === '') {
    echo json_encode([
        "status" => "ok",
        "message" => "Abanyembabazi API",
        "entities" => $allowed_entities
    ]);
    exit;
}

// Resolve entity name case-insensitively
$canonical = null;
foreach ($allowed_entities as $allowed) {
    if (strcasecmp($allowed, $entity) === 0) { $canonical = $allowed; break; }
}
if ($canonical === null) {
    http_response_code(404);
    echo json_encode(["error" => "Entity not found: $entity"]);
    exit;
}
$entity = $canonical;

// ---------- Access control ----------
$protectedRead = ['PartnerApplication', 'VolunteerApplication', 'Donation', 'Admins'];
$publicPost = ['PartnerApplication', 'VolunteerApplication', 'Donation'];

if ($entity === 'Admins'
    || ($method === 'GET' && in_array($entity, $protectedRead, true))
    || in_array($method, ['PUT', 'DELETE'], true)
    || ($method === 'POST' && !in_array($entity, $publicPost, true))
) {
    requireAuth(['admin', 'dev']);
}
$isPublicPost = ($method === 'POST' && in_array($entity, $publicPost, true));

try {
    $table = resolveTableName($pdo, $entity);
    if (!$table) {
        http_response_code(404);
        echo json_encode(["error" => "Table not found for entity: $entity"]);
        exit;
    }
    $columns = getTableColumns($pdo, $table);

    switch ($method) {
        case 'GET':
            if ($id) {
                $stmt = $pdo->prepare("SELECT * FROM `$table` WHERE id = ?");
                $stmt->execute([$id]);
                $result = $stmt->fetch();
                if ($result && $entity === 'Admins') $result = publicAdmin($result);
                echo json_encode($result ? $result : ["error" => "Record not found"]);
            } else {
                $query = "SELECT * FROM `$table`";

                if ($entity == 'SiteSettings') {
                    $query = "SELECT * FROM `$table` LIMIT 1";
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
                        $query .= " ORDER BY `$sort` $dir";
                    }
                }

                if (isset($_GET['limit'])) {
                    $limit = (int)$_GET['limit'];
                    if ($limit > 0) $query .= " LIMIT $limit";
                }

                $stmt = $pdo->query($query);
                $rows = $stmt->fetchAll();
                if ($entity === 'Admins') $rows = array_map('publicAdmin', $rows);
                echo json_encode($rows);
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

            if ($isPublicPost) {
                // Public forms cannot set review fields
                unset($data['admin_notes'], $data['status']);
                if (in_array('status', $columns, true)) $data['status'] = 'Pending';
            }
            if ($entity === 'Admins') {
                if (empty($data['email']) || empty($data['password'])) {
                    http_response_code(400);
                    echo json_encode(["error" => "Email and password are required"]);
                    exit;
                }
                $data['password'] = password_hash($data['password'], PASSWORD_DEFAULT);
                if (in_array('status', $columns, true) && empty($data['status'])) $data['status'] = 'Active';
            }

            if (empty($data)) {
                http_response_code(400);
                echo json_encode(["error" => "No valid data provided"]);
                exit;
            }

            $fields = array_keys($data);
            $placeholders = array_fill(0, count($fields), '?');
            $fieldList = implode(', ', array_map(fn($f) => "`$f`", $fields));

            $sql = "INSERT INTO `$table` ($fieldList) VALUES (" . implode(', ', $placeholders) . ")";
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

            if ($entity === 'Admins' && isset($data['password'])) {
                if ($data['password'] === '' || $data['password'] === null) {
                    unset($data['password']);
                } else {
                    $data['password'] = password_hash($data['password'], PASSWORD_DEFAULT);
                }
            }

            if (empty($data)) {
                echo json_encode(["success" => true, "message" => "No changes needed"]);
                exit;
            }

            $fields = array_map(fn($f) => "`$f` = ?", array_keys($data));
            $sql = "UPDATE `$table` SET " . implode(', ', $fields) . " WHERE id = ?";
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
            $stmt = $pdo->prepare("DELETE FROM `$table` WHERE id = ?");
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

function getTableColumns($pdo, $table) {
    $stmt = $pdo->prepare("DESCRIBE `$table`");
    $stmt->execute();
    return $stmt->fetchAll(PDO::FETCH_COLUMN);
}
?>
