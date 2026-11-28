<?php
require __DIR__ . '/vendor/autoload.php';
 
$folderId = 'YOUR_FOLDER_ID';
$maxSize  = 15 * 1024 * 1024; // 15 MB per file
$allowed  = ['image/jpeg', 'image/png', 'image/webp', 'image/heic'];
 
$client = new Google\Client();
$client->setClientId(getenv('GOOGLE_CLIENT_ID'));
$client->setClientSecret(getenv('GOOGLE_CLIENT_SECRET'));
$token = $client->fetchAccessTokenWithRefreshToken(getenv('GOOGLE_REFRESH_TOKEN'));
 
if (isset($token['error'])) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'Drive authorization failed']);
    exit;
}
 
$drive    = new Google\Service\Drive($client);
$finfo    = new finfo(FILEINFO_MIME_TYPE);
$uploaded = 0;
$errors   = [];
 
if (empty($_FILES['photos']['tmp_name'])) {
    echo json_encode(['ok' => false, 'error' => 'No files received']);
    exit;
}
 
foreach ($_FILES['photos']['tmp_name'] as $i => $tmp) {
    if ($_FILES['photos']['error'][$i] !== UPLOAD_ERR_OK) { $errors[] = 'Upload failed'; continue; }
 
    $mime = $finfo->file($tmp);
    $size = $_FILES['photos']['size'][$i];
 
    $problem = !in_array($mime, $allowed, true) ? 'Unsupported file type'
             : ($size > $maxSize ? 'File too large' : null);
 
    if ($problem) { $errors[] = $_FILES['photos']['name'][$i] . ': ' . $problem; continue; }
 
    try {
        $meta = new Google\Service\Drive\DriveFile([
            'name'    => date('Ymd_His') . '_' . bin2hex(random_bytes(3)) . '_' . basename($_FILES['photos']['name'][$i]),
            'parents' => [$folderId],
        ]);
        $drive->files->create($meta, [
            'data'       => file_get_contents($tmp),
            'mimeType'   => $mime,
            'uploadType' => 'multipart',
            'fields'     => 'id',
        ]);
        $uploaded++;
    } catch (Exception $e) {
        $errors[] = $_FILES['photos']['name'][$i] . ': Drive error';
    }
}
 
echo json_encode(['ok' => $uploaded > 0, 'uploaded' => $uploaded, 'errors' => $errors]);