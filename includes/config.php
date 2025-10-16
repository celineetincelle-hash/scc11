<?php
// WinPass config - PHP 8+
$baseUrl = (isset($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off' ? 'https' : 'http') . '://' . $_SERVER['HTTP_HOST'] . rtrim(dirname($_SERVER['PHP_SELF']), '/\\');
define('CONTENT_DIR', __DIR__ . '/../content_pages/');
function loadPageContent(string $page): array {
    $safe = preg_replace('/[^a-z0-9_-]+/i', '', $page);
    $path = CONTENT_DIR . $safe . '.json';
    if (!file_exists($path)) {
        http_response_code(404);
        return ['title'=>'Page introuvable','metaDescription'=>'Erreur 404','html'=>'<section class="container"><h1>404</h1><p>Page introuvable</p></section>'];
    }
    $raw = file_get_contents($path);
    $data = json_decode($raw, true);
    if (json_last_error() !== JSON_ERROR_NONE) {
        return ['title'=>'Erreur JSON','metaDescription'=>'Erreur JSON','html'=>'<section class="container"><h1>Erreur</h1><p>'.htmlspecialchars(json_last_error_msg()).'</p></section>'];
    }
    return $data;
}
function e(string $s): string { return htmlspecialchars($s, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8'); }
?>