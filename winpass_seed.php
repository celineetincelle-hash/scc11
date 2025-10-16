<?php
// winpass_seed.php - run once from CLI or via browser (remove after use)
require_once __DIR__ . '/api/config/database.php';

$users = [
    ['nom'=>'Admin','prenom'=>'Admin','email'=>'admin@example.com','password'=>'password123','role'=>'admin','nationalite'=>'France','passport'=>'AA000000','abonnement'=>1],
    ['nom'=>'Demo','prenom'=>'User','email'=>'demo@example.com','password'=>'password123','role'=>'user','nationalite'=>'Tunisie','passport'=>'TT123456','abonnement'=>0],
    ['nom'=>'Partner','prenom'=>'Owner','email'=>'partner@example.com','password'=>'password123','role'=>'partner','nationalite'=>'France','passport'=>'PP654321','abonnement'=>0],
];

foreach ($users as $u) {
    // check exists
    $stmt = $pdo->prepare('SELECT id FROM users WHERE email = ? LIMIT 1');
    $stmt->execute([$u['email']]);
    if ($stmt->fetch()) {
        echo "User {$u['email']} already exists\n";
        continue;
    }
    $hash = password_hash($u['password'], PASSWORD_DEFAULT);
    $stmt = $pdo->prepare('INSERT INTO users (nom, prenom, email, password, role, nationalite, passport, abonnement_actif, date_creation) VALUES (?,?,?,?,?,?,?,?,NOW())');
    $stmt->execute([$u['nom'],$u['prenom'],$u['email'],$hash,$u['role'],$u['nationalite'],$u['passport'],$u['abonnement']]);
    echo "Inserted {$u['email']}\n";
}

echo "Done. Remove or secure this file after use.\n";
