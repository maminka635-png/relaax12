<?php
// Prevent direct access
if ($_SERVER["REQUEST_METHOD"] != "POST") {
    header("HTTP/1.1 403 Forbidden");
    exit;
}

// Configuration
$to_email = "fousekjosef@seznam.cz"; // Replace with your email
$subject_prefix = "[Web Form] ";

// Function to sanitize input
function sanitize_input($data) {
    $data = trim($data);
    $data = stripslashes($data);
    $data = htmlspecialchars($data);
    return $data;
}

// Get and sanitize form data
$name = isset($_POST['name']) ? sanitize_input($_POST['name']) : '';
$email = isset($_POST['email']) ? sanitize_input($_POST['email']) : '';
$phone = isset($_POST['phone']) ? sanitize_input($_POST['phone']) : '';
$service = isset($_POST['service']) ? sanitize_input($_POST['service']) : '';
$message = isset($_POST['message']) ? sanitize_input($_POST['message']) : '';

// Validation
if (empty($name) || empty($email) || empty($phone) || empty($message)) {
    echo json_encode(["status" => "error", "message" => "Prosím vyplňte všechna povinná pole."]);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode(["status" => "error", "message" => "Neplatný formát emailu."]);
    exit;
}

// Email Content
$subject = $subject_prefix . "Nová zpráva od " . $name;

$email_content = "Byla přijata nová zpráva z webového formuláře:\n\n";
$email_content .= "Jméno: $name\n";
$email_content .= "Email: $email\n";
$email_content .= "Telefon: $phone\n";
$email_content .= "Služba: $service\n\n";
$email_content .= "Zpráva:\n$message\n";

// Email Headers
$headers = "From: $name <$email>\r\n";
$headers .= "Reply-To: $email\r\n";
$headers .= "X-Mailer: PHP/" . phpversion();

// Send Email
if (mail($to_email, $subject, $email_content, $headers)) {
    echo json_encode(["status" => "success", "message" => "Zpráva byla úspěšně odeslána."]);
} else {
    echo json_encode(["status" => "error", "message" => "Nepodařilo se odeslat zprávu. Zkuste to prosím později."]);
}
?>
