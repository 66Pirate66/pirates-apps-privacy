# Translation and review status

The portal exposes exactly the 84 locales implemented by Pirates Shopping Android 1.0.1. The source of truth is the app's `AppLanguage` enum and `locales_config.xml`, audited on 30 November 2026.

## Translation status

| Languages | Availability | Source |
|---|---|---|
| German (`de`) | Complete | Technically audited source text |
| English (`en`) | Complete | Existing English translation |
| Remaining 82 locales | Complete | Translated from the German source text |

All 84 languages have the same publication status. None is presented as having received an independent legal review. German remains the maintained source version. When the source policy changes, every resource in `assets/i18n/` must be regenerated and checked for structural completeness before publication.

RTL locales are Arabic (`ar`), Hebrew (`he`), Persian (`fa`) and Urdu (`ur`). Chinese is represented separately as Simplified (`zh-Hans`) and Traditional (`zh-Hant`); Serbian is represented in Cyrillic (`sr`) and Latin (`sr-Latn`).

