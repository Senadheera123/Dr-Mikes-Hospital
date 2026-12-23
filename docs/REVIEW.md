# Independent review • Phase 4 (`45e52f7+cr3-2159ffbe2594`)

- **Reviewed revision:** `45e52f7+cr3-2159ffbe2594` (supersedes `45e52f7+cr2-63fe6266b8b3`)
- **Date:** `2026-12-23`
- **Scope:** Read-only code, safety, accessibility, translation (`4.3 • language`), and factual register (`4.4 • facts`) audit across `AGENTS.md`, `README.md`, `docs/{PROJECT_BRIEF,PLAN,DESIGN,FACTS,LANGUAGE}.md`, `site/src/**/*`, `site/public/**/*`, and `site/tests/fixtures/*`. Zero files in `site/src/` were modified during this review.
- **Reviewer context:** Consolidated `reviewer` (`4.2`), `language` (`4.3`), and `facts` (`4.4`) audit recorded by coordinator in single-session mode (subagent delegation unavailable in current toolset; tickets remain runnable in fresh separate chats on the same revision for independent multi-chat confirmation).
- **Excluded checks:** Live mobile Lighthouse CLI execution (`T9` — `lighthouse` binary unavailable offline; tracked in `docs/TEST_REPORT.md`), manual assistive-technology screen-reader walkthrough (VoiceOver/TalkBack), and external confirmation of hospital sign-offs (`FACT-01`–`FACT-13`).

## 1. Findings (`Must fix` and `Should fix`)

| ID | Category & role | File and line | Impact | Remedy | Owner | Round & recheck |
|---|---|---|---|---|---|---|
| **REV-01** *(matches `DEF-01`)* | **Must fix** (`reviewer` / a11y) | `site/src/components/MonogramLogo.astro` | Duplicate static SVG `<linearGradient>` IDs caused header monogram fill loss under `prefers-reduced-motion: reduce`. | Fixed in `cr3` via unique `instanceId` (`splash` vs `header`); verified by `phase4-verify.mjs` (`0` duplicate IDs). Awaiting human / fresh-chat confirmation. | `builder` | Round 2 · **FIX VERIFIED (awaiting human sign-off)** |
| **REV-02** | **Should fix** (`language` / i18n) | `site/src/components/LoadingSplash.astro:18` | Hardcoded English `"DR MIKES HOSPITAL · MONOGRAM"` on `/si` and `/ta`. | Fixed in `cr3` via localized `splash.subtitle` across `en.json`, `si.json`, and `ta.json` (`281` keys in 3-way parity). Awaiting human / fresh-chat confirmation. | `builder` | Round 2 · **FIX VERIFIED (awaiting human sign-off)** |
| **REV-03** | **Should fix** (`facts` / register alignment) | `site/src/data/hospital.json:2-22` vs `docs/PROJECT_BRIEF.md:3,49`, `docs/FACTS.md:5-14`, `docs/LANGUAGE.md:15-29` | Following human chat Change Requests CR-1 and CR-3, `site/` uses `"Dr Mikes Hospital"`, the human-confirmed address `"QX9C+5XM, Ambalangoda-Palagama Rd, Piliyandala"`, Google Maps URL `https://maps.app.goo.gl/49PbNKd7MVAAKrbg8`, and omits phone numbers. Baseline Phase 1/2 planning docs (`PROJECT_BRIEF.md`, `FACTS.md`, `LANGUAGE.md`) still record the original Nawinna Medicare Maharagama brief. | Confirm with human whether `docs/FACTS.md` and `docs/LANGUAGE.md` should also be updated to `"Dr Mikes Hospital"` (Piliyandala) before Phase 5 handover. | `human` → `facts` / `lead` | Round 2 · **ADDRESS RESOLVED IN `site/`; DOCS ALIGNMENT OPEN** |
| **REV-04** | **Should fix** (`reviewer` / repo hygiene) | `Dr Mike Hospital Monogram Logo.png` (repository root, `579 KB` binary staged in Git) | This root PNG file is not referenced anywhere in `site/` (which uses pure inline vector `MonogramLogo.astro` and `site/public/favicon.svg`) and has no recorded `FACT-10` licensing/communications approval entry. | Ask human whether to keep the reference PNG outside versioned website deliverables or document its status as a non-deployed design sketch. (Never delete without asking per `AGENTS.md`.) | `human` → `lead` | Round 1 · **OPEN** |

## 2. Verified clean checks (`0` violations found)

1. **No copied third-party content (`AGENTS.md`):** Audited all `site/src/**/*` and `site/dist/**/*.html`; `0` copied phrases, slogans, phone numbers, emails, images, logos, layouts, or URLs from `nawinna.com`, `durdans.com`, or Lanka Hospitals.
2. **No fabricated clinical or commercial claims (`AGENTS.md`):** Published `site/src/data/doctors.json` and `site/src/data/packages.json` are `[]`; unknown package prices in code/fixtures use `null` (never `0`) and block booking; `0` invented awards, accreditations (e.g., no JCI/ISO claims), testimonials, patient reviews, or symptom-checker/diagnostic copy exist anywhere in `en`, `si`, or `ta`. Every unverified header, footer, service-hour, map, email, social, and payment slot carries an explicit `[PLACEHOLDER]` marker listed in `README.md`.
3. **Data minimization, payment safety & secret hygiene (`AGENTS.md`):** `AppointmentForm.astro` and `mockRequest.ts` accept strictly 4 fields (`targetValue`, `name`, `phone`, `preferredDate`); `0` National ID, medical note, invoice, or payment card fields exist; `0` API keys, tokens, or credentials appear in project files; `<form>` omits `action` and disables submit until JS attaches; Header Quick Search has no `<form>` wrapper and clears input on popover close.
4. **Trilingual parity & script legibility (`4.3 • language`):** `en.json`, `si.json`, and `ta.json` contain `275` identical keys verified at build time (`assertExactKeyParity`), with `0` raw HTML tags; `<html lang>` matches each locale; language switcher links carry `lang={targetLocale}` and preserve route slugs while stripping query parameters (`localePath`); `html[lang="si"]` and `html[lang="ta"]` apply `line-height: 1.7`; `320px` and `360px` headless Chrome checks confirmed `0` horizontal overflow across all 11 Tamil and Sinhala routes.

## 3. Unresolved hospital approvals blocking any public launch (`FACT-01`–`FACT-13`)

Public release remains **strictly prohibited** (`DemoBanner` + `noindex, nofollow` active) until signed hospital confirmation is obtained outside Git for all 13 register items in `docs/FACTS.md`:
- `FACT-01`, `FACT-02`: Official hospital name/entity alignment (`Dr Mikes Hospital` vs `Nawinna Medicare`), street entrance wording, and verified GPS map pin.
- `FACT-03`, `FACT-04`: Written switchboard and 24/7 ETU emergency call-routing numbers.
- `FACT-05`, `FACT-06`: Department-head-signed operating hours (`OPD`, `ETU`, `Laboratory`, `Pharmacy`, `Dental`, `Endoscopy`) and specialist clinic scope.
- `FACT-07`, `FACT-08`: Approved clinician roster/sessions and priced health package tariff with validity dates.
- `FACT-09`, `FACT-10`: Rooms, facilities, catering, insurance panel terms, official brand hex/logo/photography, public email,tagline/accreditations, news/updates, and social media URLs.
- `FACT-11`, `FACT-12`: Verified external bill-payment gateway URL, appointment request receiving workflow/SLA, and legal privacy notice.
- `FACT-13`: Native Sinhala and Tamil clinical & patient-readability sign-off on all `275` localized strings.
