<?php
require_once __DIR__ . '/includes/config.php';
$pageData = loadPageContent('home');
include __DIR__ . '/includes/header.php';
echo $pageData['html'];
include __DIR__ . '/includes/footer.php';
?>