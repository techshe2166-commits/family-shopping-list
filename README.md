# רשימת הקניות של המשפחה

An installable web app (PWA): Hebrew, RTL, shopping list by category with a picture per item,
shared live with the family through Firebase (Google sign-in + Firestore).

- `index.html` – the whole app
- `firebase-config.js` – the Firebase web config (null = list stays on this device only)
- `firestore.rules` – who may read/write; paste into Firebase console > Firestore > Rules
- `sw.js`, `manifest.webmanifest`, `icons/` – install to home screen, work offline
- Published by GitHub Pages on every push to `main` (`.github/workflows/pages.yml`)

Family: the first sign-in creates a family list; the "הזמנת המשפחה" button shares a `?join=<id>` link.
Prices: `families/{id}/prices/*` is written by a nightly job with a server key (step 4 of the plan).
