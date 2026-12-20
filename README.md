# Game night scores

A phone score sheet for family game night. GitHub Pages hosts the app, and a free Firebase
database carries the live scores. Players open a link. They don't need an account.

## 1. Create the database

1. Go to https://console.firebase.google.com and create a project. Google Analytics isn't needed.
2. Open **Authentication**, choose **Get started**, and under **Sign-in method** turn on **Anonymous**.
3. Open **Realtime Database** (not Firestore) and choose **Create database**. Pick a location, then **locked mode**.
4. On the database's **Rules** tab, replace everything with the contents of `database.rules.json` and choose **Publish**.
5. Open **Project settings**, then under **Your apps** add a **Web app** (the `</>` icon). Skip Firebase Hosting.
6. Copy the values it shows into `config.js`. Make sure `databaseURL` is filled in. If it's missing, copy
   it from the top of the Realtime Database page.

Stay on the free Spark plan. It doesn't ask for a card.

## 2. Put it on GitHub Pages

1. Create a **public** repository, such as `family-scorecard`.
2. Upload every file in this folder to the top level of the repository.
3. Open **Settings > Pages**, choose **Deploy from a branch**, then `main` and `/ (root)`, and save.
4. After a few minutes the app is at `https://stlth77-s.github.io/family-scorecard/`.

GitHub may warn that `config.js` contains a Google API key. Firebase web keys are meant to be public.
The database rules are what control access.

## How sharing works

- The first device to start a live game owns that score sheet. Its link holds a long random id.
- Anyone with the link can watch. Only the owner's browser can change scores, unless the owner turns on
  **Share > Who can enter scores > Anyone with the link**.
- Ownership lives in that browser. Clearing its site data or switching phones loses it, unless shared
  scoring is on.
- The player pool and phone numbers are stored only on the phone where they were entered. They are never
  sent to Firebase or GitHub.
- **Player pool > Save contacts file** makes a .vcf copy of names and numbers, for a backup or another phone.
  Keep it out of this public repository.
- Treat the link like a password: whoever has it can see names and scores.

## Picking up a game and the leaderboard

- Unfinished games stay saved. The home screen offers the latest one first, with any others under it.
- The leaderboard counts wins from finished games on the score sheet, matched by player name. Deleting a
  finished game removes its result.

## Installing it as an app

- **Android:** open the site in Chrome and tap **Install app** on the home screen, or use Chrome's menu.
- **iPhone and iPad:** in Safari, tap Share, then **Add to Home Screen**. Do this before starting a game if
  that phone will keep score, because the installed app and Safari don't share ownership of a score sheet.
- The installed app opens without a signal. Updates pushed here arrive the next time it opens online.

## Files

| File | What it does |
|---|---|
| `index.html` | The app |
| `sync.js` | Live sharing through Firebase |
| `rules.js` | How to play each game, with diagrams |
| `config.js` | Your Firebase project's settings |
| `database.rules.json` | Access rules to paste into Firebase |
| `manifest.webmanifest` | Makes the site installable |
| `sw.js` | Opens the app offline |
| `icon*.png` | App icons |
| `firebase-*.js` | Google's Firebase library, version 10.14.1 |
