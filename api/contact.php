<?php
/**
 * Contact Form API Endpoint
 * สำหรับ XAMPP / Local Development
 * 
 * วิธีใช้:
 * 1. ตั้งค่า environment variables ใน .env หรือแก้ไขในไฟล์นี้
 * 2. ติดตั้ง PHP cURL extension
 * 3. เรียกใช้: POST http://localhost/Neo/api/contact.php
 */

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Handle preflight request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

// ตรวจสอบ method
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method Not Allowed']);
    exit;
}

// อ่าน environment variables
// วิธีที่ 1: ใช้ .env file (ต้องติดตั้ง vlucas/phpdotenv)
// วิธีที่ 2: ตั้งค่าในไฟล์นี้ตรง ๆ (สำหรับทดสอบ)
$SUPABASE_URL = getenv('SUPABASE_URL') ?: 'https://idnlldzvlywccifrymfg.supabase.co';
$SUPABASE_SERVICE_ROLE_KEY = getenv('SUPABASE_SERVICE_ROLE_KEY') ?: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlkbmxsZHp2bHl3Y2NpZnJ5bWZnIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2MzQ2MTczMSwiZXhwIjoyMDc5MDM3NzMxfQ.ZGiN5Wl8ALbdOQwCv5e5IYKpBGl_plaKK8IlMG3X2wM';

// ตรวจสอบว่ามี key หรือยัง
if (empty($SUPABASE_SERVICE_ROLE_KEY) || $SUPABASE_SERVICE_ROLE_KEY === 'YOUR_SERVICE_ROLE_KEY_HERE') {
    http_response_code(500);
    echo json_encode(['error' => 'Supabase credentials not configured']);
    exit;
}

// อ่านข้อมูลจาก POST request
$input = json_decode(file_get_contents('php://input'), true);

// Validate input
$errors = [];

if (empty($input['firstName'])) {
    $errors[] = 'First name is required';
}
if (empty($input['lastName'])) {
    $errors[] = 'Last name is required';
}
if (empty($input['email']) || !filter_var($input['email'], FILTER_VALIDATE_EMAIL)) {
    $errors[] = 'Valid email is required';
}
if (empty($input['message'])) {
    $errors[] = 'Message is required';
}

if (!empty($errors)) {
    http_response_code(400);
    echo json_encode(['error' => 'Validation failed', 'details' => $errors]);
    exit;
}

// เตรียมข้อมูลสำหรับ Supabase
$data = [
    'first_name' => trim($input['firstName']),
    'last_name' => trim($input['lastName']),
    'email' => strtolower(trim($input['email'])),
    'phone' => isset($input['phone']) ? trim($input['phone']) : null,
    'project_type' => isset($input['projectType']) ? trim($input['projectType']) : null,
    'message' => trim($input['message']),
    'user_agent' => $_SERVER['HTTP_USER_AGENT'] ?? '',
    'ip_address' => $_SERVER['HTTP_X_FORWARDED_FOR'] ?? $_SERVER['REMOTE_ADDR'] ?? ''
];

// ส่งข้อมูลไป Supabase
$ch = curl_init($SUPABASE_URL . '/rest/v1/contacts');
curl_setopt_array($ch, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_POST => true,
    CURLOPT_POSTFIELDS => json_encode($data),
    CURLOPT_HTTPHEADER => [
        'Content-Type: application/json',
        'apikey: ' . $SUPABASE_SERVICE_ROLE_KEY,
        'Authorization: Bearer ' . $SUPABASE_SERVICE_ROLE_KEY,
        'Prefer: return=minimal'
    ]
]);

$response = curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
$curlError = curl_error($ch);
curl_close($ch);

if ($curlError) {
    http_response_code(500);
    echo json_encode(['error' => 'Network error', 'detail' => $curlError]);
    exit;
}

if ($httpCode >= 400) {
    http_response_code(500);
    $errorData = json_decode($response, true);
    echo json_encode(['error' => 'Database error', 'detail' => $errorData ?? $response]);
    exit;
}

// สำเร็จ
http_response_code(200);
echo json_encode(['success' => true, 'message' => 'Contact form submitted successfully']);
?>

