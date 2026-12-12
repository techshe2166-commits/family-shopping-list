# רשימת הקניות של המשפחה

An installable web app (PWA): Hebrew, RTL, shopping list by category with a picture per item,
shared live with the family through Firebase (Google sign-in + Firestore).

- `index.html` – the whole app
- `firebase-config.js` – the Firebase web config (null = list stays on this device only)
- `firestore.rules` – who may read/write; paste into Firebase console > Firestore > Rules
- `sw.js`, `manifest.webmanifest`, `icons/` – install to home screen, work offline
- Published by GitHub Pages on every push to `main` (`.github/workflows/pages.yml`)

Family: the first sign-in creates a family list; the "הזמנת המשפחה" button shares a `?join=<id>.<code>` link
that works for 7 days (one live code per family, kept in the family doc field `inv`). The person who started
the family can remove members in Settings; anyone can leave.

Security (all on the free Spark plan):
- `firestore.rules` checks the shape and size of every write, lets only members read a family, needs a live
  invite code to join, allows one new family per account per hour, and gives each family 3000 writes a day
  (counter field `wc.<day number>`, raised by every app write). The price job uses the Admin SDK and is not affected.
- App Check: put a reCAPTCHA Enterprise site key in `FIREBASE_APPCHECK` in `firebase-config.js` to turn it on.
  Free up to 10,000 checks a month; only switch on enforcement in the console after the metrics look right.
Prices: `families/{id}/prices/*` is written by a nightly job with a server key (step 4 of the plan).
