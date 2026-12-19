# Lumen (Home Screen app)

A swipe feed of the Berean Standard Bible (public domain). Runs in the browser, installs to the iPhone/iPad Home Screen, works offline.

## Put it on GitHub Pages (free)
1. On github.com: New repository, name it `bible`, set it to Public, create it.
2. Upload every file and the `icons` folder from this folder (Add file > Upload files). `bible.json` is 4 MB, which is fine.
3. Settings > Pages > Build and deployment > Source: "Deploy from a branch", Branch: `main`, folder `/ (root)`, Save.
4. After about a minute the site is at `https://<your-username>.github.io/bible/`.

## Install on iPhone or iPad
1. Open that link in Safari (not inside another app).
2. Share > Add to Home Screen > Add.
3. Open it once with a connection so it can save the Bible text. After that it works offline.

## Updating later
Replace the changed files in the repo and change `VERSION` in `sw.js` (for example `lumen-v3`) so phones pick up the new files.

## Translations
BSB is built in. WEB (World English Bible, public domain) downloads the first time you pick it in Reading settings, then works offline.

## Backups
Reading settings > Export saves your verses, notes and collections to a file. Import merges it back. iOS can clear a Home Screen app's data after weeks of not using it, so export once in a while.
