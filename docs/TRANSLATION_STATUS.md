# Translation and review status

The portal exposes exactly the 84 locales implemented by Pirates Shopping Android 1.0.1. The source of truth is the app's `AppLanguage` enum and `locales_config.xml`, audited on 30 November 2026.

## Legal text status

| Languages | Availability | Legal review |
|---|---|---|
| German (`de`) | Complete source text | Technical source audit completed; independent legal review pending |
| English (`en`) | Complete translation | Technical source audit completed; independent legal/language review pending |
| Remaining 82 locales | English fallback with visible notice | No legal translation published |

The site must not label a machine-generated or unreviewed legal translation as reviewed. To publish another locale, translate the complete policy, have it reviewed by a competent person, add its page section/resource, change its `legal` state in `assets/languages.json`, and extend the validation test.

RTL locales are Arabic (`ar`), Hebrew (`he`), Persian (`fa`) and Urdu (`ur`). Chinese is represented separately as Simplified (`zh-Hans`) and Traditional (`zh-Hant`); Serbian is represented in Cyrillic (`sr`) and Latin (`sr-Latn`).

