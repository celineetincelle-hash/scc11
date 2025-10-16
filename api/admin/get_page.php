<?php
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../utils/helpers.php';
require_once __DIR__ . '/../utils/jwt.php';

$token = get_bearer_token(); if (!$token) json_response(['success'=>false,'message'=>'Missing token'],401);
$payload = jwt_verify($token); if (!$payload) json_response(['success'=>false,'message'=>'Invalid token'],401);
if ($payload['role'] !== 'admin') json_response(['success'=>false,'message'=>'Forbidden'],403);

$input = $_GET['file'] ?? null;
if (!$input) json_response(['success'=>false,'message'=>'Missing file'],400);
$file = basename($input);
$path = realpath(__DIR__ . '/../../content_pages/' . $file);
if (!$path || strpos($path, realpath(__DIR__ . '/../../content_pages')) !== 0) json_response(['success'=>false,'message'=>'Invalid file path'],400);
if (!file_exists($path)) json_response(['success'=>false,'message'=>'File not found'],404);
$content = file_get_contents($path);
json_response(['success'=>true,'data'=>['file'=>$file,'content'=>$content]]);
?>
