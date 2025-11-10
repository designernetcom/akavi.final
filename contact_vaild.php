<?php
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require 'PHPMailer/src/Exception.php';
require 'PHPMailer/src/PHPMailer.php';
require 'PHPMailer/src/SMTP.php';

header('Content-Type: text/plain; charset=utf-8');

$error = "";

// Validation
if (!isset($_POST['name']) || trim($_POST['name']) === "") {
    $error .= "Name is required<br>";
} elseif (!preg_match('/^[a-zA-Z\s]+$/', $_POST['name'])) {
    $error .= "Enter a valid name (letters and spaces only)<br>";
}

if (!isset($_POST['email']) || trim($_POST['email']) === "") {
    $error .= "Email is required<br>";
} elseif (!filter_var($_POST['email'], FILTER_VALIDATE_EMAIL)) {
    $error .= "Enter a valid email address<br>";
}

if (!isset($_POST['phone']) || trim($_POST['phone']) === "") {
    $error .= "Phone number is required<br>";
} elseif (!preg_match('/^[0-9+\-\s]{7,15}$/', $_POST['phone'])) {
    $error .= "Enter a valid phone number<br>";
}

if (!isset($_POST['message']) || trim($_POST['message']) === "") {
    $error .= "Message is required<br>";
}

if ($error === "") {
    // Sanitize input
    $name = htmlspecialchars(trim($_POST['name']));
    $email = htmlspecialchars(trim($_POST['email']));
    $phone = htmlspecialchars(trim($_POST['phone']));
    $message = nl2br(htmlspecialchars(trim($_POST['message'])));

    $mail = new PHPMailer(true);

    try {
        // SMTP config
        $mail->isSMTP();
        $mail->Host       = 'smtp.gmail.com';
        $mail->SMTPAuth   = true;
        $mail->Username   = 'designernetcom@gmail.com';       // change this
        $mail->Password   = 'zorekeuwtjyuqhdg';      // change this (app password)
        $mail->SMTPSecure = 'ssl';
        $mail->Port       = 465;

        $mail->setFrom('swarajelbhar@gmail.com', 'Akavi Chairs'); // change this
        $mail->addReplyTo($email, $name);
        $mail->addAddress('swarajelbhar@gmail.com'); // where to receive the email

        // Email content
        $mail->isHTML(true);
        $mail->Subject = 'New Contact Form Submission';

        $mail->Body = "
            <html>
            <head>
                <style>
                    body { font-family: Arial, sans-serif; background: #f8f9fa; padding: 20px; }
                    .container { background: #fff; padding: 20px; border-radius: 8px; box-shadow: 0 0 10px #ddd; }
                    h2 { color: #C50B33; }
                    table { width: 100%; border-collapse: collapse; margin-top: 20px; }
                    td { padding: 10px; border: 1px solid #ddd; }
                    strong { color: #333; }
                </style>
            </head>
            <body>
                <div class='container'>
                    <h2>New Contact Form Submission</h2>
                    <table>
                        <tr><td><strong>Name:</strong></td><td>$name</td></tr>
                        <tr><td><strong>Email:</strong></td><td>$email</td></tr>
                        <tr><td><strong>Phone:</strong></td><td>$phone</td></tr>
                        <tr><td><strong>Message:</strong></td><td>$message</td></tr>
                    </table>
                </div>
            </body>
            </html>
        ";

        if ($mail->send()) {
            // Confirmation email to user
            $mail->clearAllRecipients();
            $mail->addAddress($email);
            $mail->Subject = 'Thank You for Contacting Us';
            $mail->Body = "
                <html>
                <head>
                    <style>
                        body { font-family: Arial, sans-serif; background: #f8f9fa; padding: 20px; }
                        .container { background: #fff; padding: 20px; border-radius: 8px; box-shadow: 0 0 10px #ddd; text-align: center; }
                        h2 { color: #C50B33; }
                        p { font-size: 16px; color: #333; }
                    </style>
                </head>
                <body>
                    <div class='container'>
                        <h2>Thank You, $name!</h2>
                        <p>We have received your message and will get back to you shortly.</p>
                        <p><strong>– Your Company Name</strong></p>
                    </div>
                </body>
                </html>
            ";
            $mail->send();

            echo "sent";
        } else {
            echo "Sorry, an error occurred while sending the form details.";
        }
    } catch (Exception $e) {
        echo "Mailer Error: " . $mail->ErrorInfo;
    }
} else {
    echo $error;
}
