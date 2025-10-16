<?php
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../utils/helpers.php';
require_once __DIR__ . '/../utils/jwt.php';

$token = get_bearer_token(); if (!$token) json_response(['success'=>false,'message'=>'Missing token'],401);
$payload = jwt_verify($token); if (!$payload) json_response(['success'=>false,'message'=>'Invalid token'],401);
if ($payload['role'] !== 'admin') json_response(['success'=>false,'message'=>'Forbidden'],403);

$input = json_decode(file_get_contents('php://input'), true);
if (!$input || empty($input['file']) || !isset($input['content'])) json_response(['success'=>false,'message'=>'Missing parameters'],400);

$file = basename($input['file']);
$savePath = __DIR__ . '/../../content_pages/' . $file;
if (file_put_contents($savePath, $input['content']) === false) json_response(['success'=>false,'message'=>'Failed to save'],500);

json_response(['success'=>true,'message'=>'Saved', 'data'=>['file'=>$file]]);
?>
