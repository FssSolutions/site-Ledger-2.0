# SiteLedger marketing site

A static, single-page site explaining SiteLedger's features. No build step:
plain HTML, CSS and a few lines of JavaScript.

```sh
npx serve website        # or: python3 -m http.server -d website 8080
```

Deploy by uploading this folder to any static host (Netlify, Cloudflare
Pages, GitHub Pages, S3).

Before publishing, set `APP_URL` at the top of `script.js` to where the app is
hosted. It points the "Open the app" buttons at the app and the footer's
Privacy and Terms links at the app's `/privacy.html` and `/terms.html`. Until
it is set, those links go to the contact section.

Fonts (Syne, DM Sans, DM Mono) and the orange `#E8651A` match the app.
