<?php
// utils/jwt.php
// Uses firebase/php-jwt if available; otherwise falls back to a simple implementation.
// Recommended: run `composer require firebase/php-jwt` on the server.

$JWT_SECRET = getenv('JWT_SECRET') ?: 'change_this_secret_key';

// Try to use firebase/php-jwt if present
if (file_exists(__DIR__ . '/../../vendor/autoload.php')) {
    require_once __DIR__ . '/../../vendor/autoload.php';
    use \Firebase\JWT\JWT;
    use \Firebase\JWT\Key;

    function jwt_generate($payload) {
        global $JWT_SECRET;
        $now = time();
        if (!isset($payload['iat'])) $payload['iat'] = $now;
        if (!isset($payload['exp'])) $payload['exp'] = $now + 86400;
        return JWT::encode($payload, $JWT_SECRET, 'HS256');
    }

    function jwt_verify($jwt) {
        global $JWT_SECRET;
        try {
            $decoded = JWT::decode($jwt, new Key($JWT_SECRET, 'HS256'));
            // convert to associative array
            return json_decode(json_encode($decoded), true);
        } catch (Exception $e) {
            return false;
        }
    }
} else {
    // Minimal fallback (not recommended for production)
    function base64url_encode($data) { return rtrim(strtr(base64_encode($data), '+/', '-_'), '='); }
    function base64url_decode($data) { $remainder = strlen($data) % 4; if ($remainder) $data .= str_repeat('=', 4 - $remainder); return base64_decode(strtr($data, '-_', '+/')); }

    function jwt_generate($payload) {
        global $JWT_SECRET;
        $header = ['alg'=>'HS256','typ'=>'JWT'];
        $segments = [];
        $segments[] = base64url_encode(json_encode($header));
        $segments[] = base64url_encode(json_encode($payload));
        $signing_input = implode('.', $segments);
        $sig = hash_hmac('sha256', $signing_input, $JWT_SECRET, true);
        $segments[] = base64url_encode($sig);
        return implode('.', $segments);
    }

    function jwt_verify($jwt) {
        global $JWT_SECRET;
        $parts = explode('.', $jwt);
        if(count($parts) !== 3) return false;
        list($headb64, $bodyb64, $cryptob64) = $parts;
        $sig = base64url_decode($cryptob64);
        $payload = json_decode(base64url_decode($bodyb64), true);
        $verified = hash_hmac('sha256', $headb64.'.'.$bodyb64, $JWT_SECRET, true);
        if (!hash_equals($verified, $sig)) return false;
        return $payload;
    }
}
