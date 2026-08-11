<?php
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Méthode non autorisée']);
    exit;
}

require_once __DIR__ . '/../vendor/autoload.php';

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

$input = json_decode(file_get_contents('php://input'), true);

$name = trim($input['name'] ?? '');
$email = trim($input['email'] ?? '');
$subject = trim($input['subject'] ?? '');
$message = trim($input['message'] ?? '');

if (empty($email) || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Email invalide']);
    exit;
}

if (empty($name) || empty($message)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Nom et message requis']);
    exit;
}

$envFile = __DIR__ . '/../.env';
if (file_exists($envFile)) {
    $dotenv = parse_ini_file($envFile);
} else {
    $dotenv = [];
}

$mail = new PHPMailer(true);

try {
    $mail->isSMTP();
    $mail->Host       = getenv('SMTP_HOST') ?: ($dotenv['SMTP_HOST'] ?? 'smtp.gmail.com');
    $mail->SMTPAuth   = true;
    $mail->Username   = getenv('SMTP_USER') ?: ($dotenv['SMTP_USER'] ?? '');
    $mail->Password   = getenv('SMTP_PASS') ?: ($dotenv['SMTP_PASS'] ?? '');
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
    $mail->Port       = getenv('SMTP_PORT') ?: ($dotenv['SMTP_PORT'] ?? 587);

    $fromEmail = getenv('SMTP_USER') ?: ($dotenv['SMTP_USER'] ?? $email);
    $toEmail   = getenv('TO_EMAIL') ?: ($dotenv['TO_EMAIL'] ?? 'fotsingfrancislaurand@gmail.com');

    $mail->setFrom($fromEmail, $name);
    $mail->addAddress($toEmail);
    $mail->addReplyTo($email, $name);

    $mail->isHTML(true);
    $mail->CharSet = 'UTF-8';

    $mail->Subject = !empty($subject) ? $subject : 'Nouveau message depuis votre site';
    $mail->Body    = "
        <h2>Nouveau message</h2>
        <p><strong>Nom :</strong> {$name}</p>
        <p><strong>Email :</strong> {$email}</p>
        <p><strong>Sujet :</strong> " . (!empty($subject) ? $subject : 'Non spécifié') . "</p>
        <p><strong>Message :</strong></p>
        <p>" . nl2br(htmlspecialchars($message)) . "</p>
    ";
    $mail->AltBody = "Nom : {$name}\nEmail : {$email}\nMessage : {$message}";

    $mail->send();

    echo json_encode(['success' => true, 'message' => 'Email envoyé avec succès']);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Erreur : ' . $mail->ErrorInfo]);
}
