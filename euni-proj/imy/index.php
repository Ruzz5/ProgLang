<?php
$config = require __DIR__ . '/config.php';

// Keep the redirect server-side rather than exposing the destination in JavaScript.
if (isset($_GET['go'])) {
    header('Location: ' . $config['redirect_url'], true, 302);
    exit;
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Sign in</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=Manrope:wght@400;600&display=swap">
<link rel="stylesheet" href="assets/css/style.css">
</head>
<body>
<button id="dark">☾ Dark mode</button>

<main class="card">
  <h1>Welcome back</h1>
  <p class="sub">Sign in to continue.</p>
  <label for="e">Email</label>
  <input id="e" type="email" placeholder="you@example.com" autocomplete="off">
  <label for="p">Password</label>
  <input id="p" type="password" placeholder="Click to unlock with Student Premium" autocomplete="current-password" readonly aria-haspopup="dialog" aria-controls="payment">
  <label for="g">Gender</label>
  <select id="g"></select>
  <label for="a">Age</label>
  <input id="a" placeholder="(4 + 5) * 2" autocomplete="off" spellcheck="false">
  <div class="hint" id="ah">Write one line of code that equals your age.</div>
  <div class="btnwrap"><button id="go">Sign in</button></div>
  <p id="msg"></p>
</main>

<div class="modal payment-modal" id="payment" aria-hidden="true">
  <section class="payment-box" role="dialog" aria-modal="true" aria-labelledby="payment-title">
    <header class="payment-header">
      <span class="payment-mark">₱</span>
      <div><strong>STUDENT PREMIUM</strong><small>CHECKOUT</small></div>
      <button id="closepayment" class="payment-close" type="button" aria-label="Close checkout">&times;</button>
    </header>
    <div id="paymentcontent" class="payment-content">
      <p class="payment-secure">SUBSCRIPTION</p>
      <h2 id="payment-title">Unlock your password</h2>
      <p class="payment-description">Complete this checkout to continue to sign in.</p>
      <div class="payment-summary">
        <div><span>Student Premium</span><small>One-time subscription</small></div>
        <strong>₱67.00</strong>
      </div>
      <div class="payment-method"><span class="method-icon">✓</span><span>Payment method</span><strong>Simulation only</strong></div>
      <p class="payment-disclaimer">just gcash my location, sir!.</p>
      <button id="mockpay" class="payment-primary" type="button">Subscribe</button>
      <button id="cancelpayment" class="payment-secondary" type="button">Not now</button>
    </div>
  </section>
</div>

<div class="modal" id="cap"><div class="mbox" id="capbox"></div></div>

<div id="void">
  <img id="dimg" src="<?= htmlspecialchars($config['dark_image'], ENT_QUOTES, 'UTF-8') ?>" alt="">
  <div id="dtext"><?= htmlspecialchars($config['dark_text'], ENT_QUOTES, 'UTF-8') ?></div>
</div>

<script>
window.APP_CONFIG = <?= json_encode([
    'sounds' => $config['sounds'],
], JSON_UNESCAPED_SLASHES | JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) ?>;
</script>
<script src="assets/js/script.js"></script>
</body>
</html>