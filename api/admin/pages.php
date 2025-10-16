<?php
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../utils/helpers.php';
require_once __DIR__ . '/../utils/jwt.php';

$token = get_bearer_token(); if (!$token) json_response(['success'=>false,'message'=>'Missing token'],401);
$payload = jwt_verify($token); if (!$payload) json_response(['success'=>false,'message'=>'Invalid token'],401);
if ($payload['role'] !== 'admin') json_response(['success'=>false,'message'=>'Forbidden'],403);

$contentDir = __DIR__ . '/../../content_pages';
if (!is_dir($contentDir)) json_response(['success'=>false,'message'=>'Content dir missing'],500);

$files = array_values(array_filter(scandir($contentDir), function($f) use ($contentDir){ return is_file($contentDir.'/'.$f) && preg_match('/\.html$/i',$f); }));
json_response(['success'=>true,'message'=>'ok','data'=>$files]);
?>
