# Pirates Shopping Android 1.0.1 – privacy audit

Audit date: 30 November 2026. Audited source: final Android 1.0.1 project and its generated release manifest.

## Confirmed implementation

- Local Room data: shopping items, quantities, units, completion state/times, stores, store categories, local profiles, product memory, favourites and usage statistics.
- Preferences: selected locale, one of 13 themes, interaction and backup settings.
- Manual and scheduled backups through Android's Storage Access Framework/document providers.
- Android system backup disabled (`allowBackup=false`).
- Optional backup encryption: AES-256-GCM; PBKDF2-HMAC-SHA256 with random 16-byte salt and 210,000 iterations.
- Automatic-backup password encrypted with a non-exportable Android Keystore AES-256 key; manual passwords are not stored.
- Google Play Billing Library 9.1.0; one-time consumable voluntary support products; no feature unlock.
- No location, contacts, camera, microphone or broad storage permission.
- No analytics, advertising, tracking or crash-reporting SDK identified.
- No direct app networking identified outside Billing and user-selected Android document providers.

## Release permissions

`com.android.vending.BILLING`, `INTERNET`, `ACCESS_NETWORK_STATE`, `WAKE_LOCK`, `RECEIVE_BOOT_COMPLETED`, `FOREGROUND_SERVICE`, plus the generated non-exported dynamic-receiver permission. WorkManager contributes background scheduling permissions; Billing contributes purchase/network integration.

## Google Play Data safety alignment points

Console declarations should state that ordinary shopping content remains local and is not collected by the developer. Google Play processes purchase and transaction data for voluntary support. A user-selected cloud/document provider may process backup files only when the user chooses it. Advertising and analytics are absent. Recheck the console whenever dependencies, permissions, backups or Billing change.

## Open checks

- Independent legal review of German and English wording.
- Confirm Google Play Console Data safety answers against the exact artifact uploaded to the production track.
- Confirm configured in-app product IDs and Google Play retention/disclosure wording before release.

