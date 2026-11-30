# Technical documentation

## Architecture

The portal is a static GitHub Pages site. Every app has a stable directory URL and its own self-contained policy page. Shared presentation and language handling live in `assets/style.css`, `assets/site.js` and `assets/languages.json`.

The language selector writes only `?lang=<code>` and the corresponding section hash to the URL. It does not use cookies, local storage, geolocation, account data or external APIs. Selecting a language never changes the current app path. The page sets `lang` and `dir` on the root element; Arabic, Hebrew, Persian and Urdu use RTL.

If JavaScript or the language resource fails, both authoritative German and English content remain in the HTML and are reachable by anchors. This keeps the privacy policy readable without scripting.

## Adding another app

Copy the page structure, not the privacy claims. Audit the exact production artifact and source. Record app version, package ID, local data, permissions, libraries, network destinations, deletion, accounts, backups and payment handling. Add the new stable route to the overview and footer. Extend automated tests with the route.

## Deployment

GitHub Pages publishes the repository root from the main branch. Develop on a branch, review the rendered pages, merge, then verify `/`, `/shopping/`, `/music/` and `/website/`. The Shopping URL must never be unavailable because it is registered in Google Play Console.

