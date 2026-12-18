<?php
/**
 * Lightweight cPanel PHP Contact Form Handler
 * Place inside public_html alongside the Vite dist build if hosting statically on cPanel,
 * and configure VITE_CONTACT_ENDPOINT="./contact.php" before running npm run build.
 */

header('Content-Type: application/json; charset=UTF-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method not allowed']);
    exit;
}

$recipientEmail = 'ashiqur.shuvo.rahman@gmail.com, hashtore.contact@gmail.com';
$fromEmail = 'noreply@drashikortho.com';

$rawInput = file_get_contents('php://input');
$data = json_decode($rawInput, true);
if (!is_array($data)) {
    $data = $_POST;
}

// Honeypot check
if (!empty($data['website'])) {
    echo json_encode(['ok' => true]);
    exit;
}

$appointmentId = trim(strip_tags((string)($data['appointmentId'] ?? ('apt_' . time()))));
$name = trim(strip_tags((string)($data['name'] ?? '')));
$phone = trim(strip_tags((string)($data['phone'] ?? '')));
$preferredDate = trim(strip_tags((string)($data['preferredDate'] ?? '')));
$message = trim(strip_tags((string)($data['message'] ?? '')));
$language = (($data['language'] ?? 'bn') === 'en') ? 'English' : 'Bengali (বাংলা)';

if (mb_strlen($name) < 2 || mb_strlen($phone) < 10 || empty($preferredDate) || mb_strlen($message) < 5) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Invalid form input']);
    exit;
}

$safeId = htmlspecialchars($appointmentId, ENT_QUOTES, 'UTF-8');
$safeName = htmlspecialchars($name, ENT_QUOTES, 'UTF-8');
$safePhone = htmlspecialchars($phone, ENT_QUOTES, 'UTF-8');
$safeDate = htmlspecialchars($preferredDate, ENT_QUOTES, 'UTF-8');
$safeMessage = nl2br(htmlspecialchars($message, ENT_QUOTES, 'UTF-8'));
$safeLang = htmlspecialchars($language, ENT_QUOTES, 'UTF-8');

$subjectName = preg_replace('/[\r\n]+/', ' ', $name);
$subjectDate = preg_replace('/[\r\n]+/', ' ', $preferredDate);
$subject = "New Appointment Inquiry: {$subjectName} ({$subjectDate}) — Ashik Orthopedic Clinic";

$body = '<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8" /></head>'
    . '<body style="margin:0;padding:24px;background:#F6F8FB;font-family:Segoe UI,Arial,sans-serif;color:#172B4D;">'
    . '<table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width:600px;width:100%;margin:0 auto;background:#FFFFFF;border-radius:12px;overflow:hidden;border:1px solid #DCE6F2;">'
    . '<tr><td style="background:#0B2D5C;padding:20px 24px;color:#FFFFFF;">'
    . '<p style="margin:0;font-size:12px;color:#CFE4FF;text-transform:uppercase;">Ashik Orthopedic, Sports Injury &amp; Pain Clinic</p>'
    . '<h2 style="margin:6px 0 0;font-size:20px;color:#FFFFFF;">New Patient Appointment Request</h2>'
    . '</td></tr>'
    . '<tr><td style="padding:22px 24px;">'
    . '<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;border:1px solid #DCE6F2;font-size:14px;">'
    . '<tr style="background:#F6F8FB;"><td style="padding:10px 12px;font-weight:600;color:#0B2D5C;border-bottom:1px solid #E5EDF6;width:36%;">Reference ID</td><td style="padding:10px 12px;border-bottom:1px solid #E5EDF6;">' . $safeId . '</td></tr>'
    . '<tr><td style="padding:10px 12px;font-weight:600;color:#0B2D5C;border-bottom:1px solid #E5EDF6;">Patient Name</td><td style="padding:10px 12px;font-weight:700;border-bottom:1px solid #E5EDF6;">' . $safeName . '</td></tr>'
    . '<tr style="background:#F6F8FB;"><td style="padding:10px 12px;font-weight:600;color:#0B2D5C;border-bottom:1px solid #E5EDF6;">Phone Number</td><td style="padding:10px 12px;border-bottom:1px solid #E5EDF6;"><a href="tel:' . $safePhone . '" style="color:#1769D2;font-weight:700;">' . $safePhone . '</a></td></tr>'
    . '<tr><td style="padding:10px 12px;font-weight:600;color:#0B2D5C;border-bottom:1px solid #E5EDF6;">Preferred Date</td><td style="padding:10px 12px;border-bottom:1px solid #E5EDF6;">' . $safeDate . '</td></tr>'
    . '<tr style="background:#F6F8FB;"><td style="padding:10px 12px;font-weight:600;color:#0B2D5C;border-bottom:1px solid #E5EDF6;">Symptoms / Concern</td><td style="padding:10px 12px;border-bottom:1px solid #E5EDF6;">' . $safeMessage . '</td></tr>'
    . '<tr><td style="padding:10px 12px;font-weight:600;color:#0B2D5C;">Form Language</td><td style="padding:10px 12px;">' . $safeLang . '</td></tr>'
    . '</table></td></tr></table></body></html>';

$headers = "MIME-Version: 1.0\r\n"
    . "Content-Type: text/html; charset=UTF-8\r\n"
    . "From: Ashik Orthopedic Clinic <{$fromEmail}>\r\n";

$sent = @mail($recipientEmail, $subject, $body, $headers);

if ($sent) {
    echo json_encode(['ok' => true]);
} else {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'Mail delivery unavailable']);
}
