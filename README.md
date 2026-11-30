# Pirates Apps privacy portal

Static, privacy-friendly GitHub Pages site for app-specific privacy policies.

## Public routes

- `/` – app overview
- `/shopping/` – Pirates Shopping Android 1.0.1
- `/music/` – Pirates Music Android 1.0
- `/website/` – privacy information for this website

Existing routes are permanent because app-store listings link to them. Do not rename or remove them.

## Privacy properties

The site uses only local HTML, CSS, JavaScript and image files. It contains no analytics, advertising, third-party fonts, embeds, cookies or browser storage. The language choice is kept in the URL (`?lang=`), so links remain shareable and the selected app route is preserved.

## Languages

`assets/languages.json` is the canonical list of 84 languages taken from Pirates Shopping Android 1.0.1. German and English legal texts are available. Other language selections deliberately fall back to English and display a clear notice until a legally competent reviewer approves a complete translation. See `docs/TRANSLATION_STATUS.md`.

## Adding an app

1. Audit the released app rather than copying another app's policy.
2. Create `<app-slug>/index.html`; keep the URL stable.
3. Add a card to `index.html`.
4. Document version, package ID, audit evidence, permissions, providers and translation status.
5. Run `node tests/validate.mjs` and test keyboard, mobile and RTL display locally.
6. Publish through a reviewed pull request and verify every public route after deployment.

Never commit app source, APKs, credentials, signing keys, private test data or NAS details to this repository.

