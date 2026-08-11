<?php
header('Content-Type: application/json');

$response = [
    'php_version' => phpversion(),
    'vendor_exists' => file_exists(__DIR__ . '/../vendor/autoload.php'),
    'vendor_path' => realpath(__DIR__ . '/../vendor/autoload.php') ?: 'not found',
    'env_SMTP_HOST' => getenv('SMTP_HOST') ?: 'NOT SET',
    'env_SMTP_USER' => getenv('SMTP_USER') ?: 'NOT SET',
    'env_SMTP_PASS' => getenv('SMTP_PASS') ? 'SET (hidden)' : 'NOT SET',
    'env_SMTP_PORT' => getenv('SMTP_PORT') ?: 'NOT SET',
    'env_TO_EMAIL' => getenv('TO_EMAIL') ?: 'NOT SET',
    'all_env' => array_keys(getenv() ?: []),
];

echo json_encode($response, JSON_PRETTY_PRINT);
