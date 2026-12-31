# Smart Kids English Learning

An English learning app for ages 5 to 10: nouns, pronouns, verbs, tenses, synonyms, antonyms, spelling, reading and speaking. It installs on phones, tablets and computers, and works offline after the first visit.

Eight topics (verbs, singular and plural, and all six tenses) also have **More practice**: 24 sentences each, eight at a time, with missed ones brought back.

## Install

- **Android or computer (Chrome, Edge):** open the app and choose **Install the app** at the bottom of the start page.
- **iPhone or iPad (Safari):** open the app, tap **Share**, then **Add to Home Screen**.

## Files

| Path | What it is |
|---|---|
| `app/index.html` | The whole app: lessons, tasks, pictures and fonts |
| `app/sw.js` | Saves the app for offline use |
| `app/pwa.js` | The install button |
| `app/manifest.webmanifest`, `app/icons/` | App name and icons |

After changing anything in `app/`, raise `VERSION` in `app/sw.js` so installed copies update.

Every push to `main` publishes `app/` to GitHub Pages. In the repository, **Settings > Pages > Source** must be set to **GitHub Actions**.

Stars are stored only on the child's device. The app collects no data.

## Credits

Fonts: [Andika](https://software.sil.org/andika/) and [Baloo 2](https://github.com/EkType/Baloo2), under the SIL Open Font License 1.1.
