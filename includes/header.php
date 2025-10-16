<?php
require_once __DIR__ . '/config.php';
$pageData = $pageData ?? ['title'=>'WinPass','metaDescription'=>'Plateforme WinPass','html'=>''];
?>
<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title><?= e($pageData['title']) ?> | WinPass</title>
<meta name="description" content="<?= e($pageData['metaDescription']) ?>">
<link rel="stylesheet" href="<?= $baseUrl ?>/assets/css/style.css">
<script src="<?= $baseUrl ?>/assets/js/main.js" defer></script>
</head>
<body>
<header class="site-header"><div class="container header-inner"><a href="<?= $baseUrl ?>/index.php" class="logo">WinPass</a><nav class="nav"><ul><li><a href="<?= $baseUrl ?>/index.php">Accueil</a></li><li><a href="<?= $baseUrl ?>/offers.php">Fonctionnalités</a></li><li><a href="<?= $baseUrl ?>/contact.php">Contact</a></li><li><a href="<?= $baseUrl ?>/about.php">À propos</a></li></ul></nav></div></header>
<main class="content-area">
