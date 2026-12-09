# ProgLang


```text
troll-login-vscode/
├── index.php                 # forwards to imy/
└── imy/
    ├── index.php
    ├── config.php
    ├── black.png
    ├── assets/
    │   ├── css/style.css
    │   └── js/script.js
    └── README.md
```

## Run with XAMPP

1. Keep the project at `C:\xampp\htdocs\troll-login-vscode\` (the site itself is in the `imy` subfolder).
2. Start **Apache** in the XAMPP Control Panel.
3. Open `http://localhost/troll-login-vscode/`. The root entry point forwards to `imy/`.

PHP must be run through Apache (or PHP's built-in development server). Do not open `index.php` by double-clicking it.

## Customize

Edit `config.php`:
- `redirect_url`: where the page redirects after its challenges.
- `sounds`: optional sound file paths/URLs. The included `assets/sounds/faah.mp3` is used for typing by default; leave the entries empty to use the built-in synthesized effects.
- `dark_image`: image path, such as `black.png` or `assets/images/dark-mode.jpg`. Dark-mode images are constrained to fit the screen.
- `dark_text`: caption displayed on the dark screen.

Put image files beside `config.php` or in `assets/images/`, and sound files in `assets/sounds/`.
