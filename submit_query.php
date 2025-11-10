<?php
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require 'PHPMailer/src/Exception.php';
require 'PHPMailer/src/PHPMailer.php';
require 'PHPMailer/src/SMTP.php';

header('Content-Type: text/plain; charset=utf-8');

$required_fields = ['name', 'email', 'phone', 'address', 'city', 'state', 'pincode', 'category', 'quantity', 'message'];
foreach ($required_fields as $field) {
    if (empty($_POST[$field])) {
        exit("$field is required");
    }
}

$name = htmlspecialchars(trim($_POST['name']));
$email = htmlspecialchars(trim($_POST['email']));
$phone = htmlspecialchars(trim($_POST['phone']));
$address = htmlspecialchars(trim($_POST['address']));
$city = htmlspecialchars(trim($_POST['city']));
$state = htmlspecialchars(trim($_POST['state']));
$pincode = htmlspecialchars(trim($_POST['pincode']));
$category = htmlspecialchars(trim($_POST['category']));
$quantity = (int)$_POST['quantity'];
$message = nl2br(htmlspecialchars(trim($_POST['message'])));

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    exit("Invalid email");
}

$mail = new PHPMailer(true);
try {
    $mail->isSMTP();
    $mail->Host = 'smtp.gmail.com';
    $mail->SMTPAuth = true;
    $mail->Username = 'designernetcom@gmail.com'; // your email here
    $mail->Password = 'zorekeuwtjyuqhdg';    // your app password here
    $mail->SMTPSecure = 'ssl';
    $mail->Port = 465;

    $mail->setFrom('swarajelbhar@gmail.com', 'Akavi Chair');
    $mail->addAddress('swarajelbhar@gmail.com'); // where you want the lead

    $mail->isHTML(true);
    $mail->Subject = 'New Product Query Received';

    $mail->Body = '
<html>
<head>
  <style>
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      background-color: #f9f9f9;
      margin: 0; padding: 0;
      color: #333;
    }
    .container {
      background-color: #ffffff;
      max-width: 600px;
      margin: 30px auto;
      padding: 30px;
      border-radius: 8px;
      box-shadow: 0 4px 15px rgba(0,0,0,0.1);
      border: 1px solid #e0e0e0;
    }
    h2 {
      color: #007BFF;
      margin-bottom: 25px;
      font-weight: 600;
      font-size: 24px;
      text-align: center;
    }
    table {
      width: 100%;
      border-collapse: collapse;
    }
    td {
      padding: 10px 15px;
      border-bottom: 1px solid #eee;
      vertical-align: top;
    }
    td.label {
      font-weight: 600;
      color: #555;
      width: 150px;
      background-color: #f7f7f7;
      border-right: 1px solid #eee;
    }
    p.message {
      white-space: pre-wrap;
      line-height: 1.5;
      margin: 0;
    }
    .footer {
      margin-top: 30px;
      font-size: 13px;
      color: #999;
      text-align: center;
      border-top: 1px solid #eee;
      padding-top: 15px;
    }
  </style>
</head>
<body>
  <div class="container">
    <h2>New Product Query Received</h2>
    <table>
      <tr><td class="label">Name</td><td>' . $name . '</td></tr>
      <tr><td class="label">Email</td><td>' . $email . '</td></tr>
      <tr><td class="label">Phone</td><td>' . $phone . '</td></tr>
      <tr><td class="label">Address</td><td>' . $address . '</td></tr>
      <tr><td class="label">City</td><td>' . $city . '</td></tr>
      <tr><td class="label">State</td><td>' . $state . '</td></tr>
      <tr><td class="label">Pincode</td><td>' . $pincode . '</td></tr>
      <tr><td class="label">Category</td><td>' . $category . '</td></tr>
      <tr><td class="label">Quantity</td><td>' . $quantity . '</td></tr>
      <tr><td class="label">Message</td><td><p class="message">' . $message . '</p></td></tr>
    </table>
    <div class="footer">This email was sent from your website contact form.</div>
  </div>
</body>
</html>
';

    $mail->send();

    echo "sent";
} catch (Exception $e) {
    echo "Mailer Error: " . $mail->ErrorInfo;
}
