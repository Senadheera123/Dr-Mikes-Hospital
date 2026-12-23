# Nawinna patient website • Phase 1 plan

Prioritize a worried family member on a slow mobile connection in Maharagama. Put emergency visibility, doctor search, health packages, phone contact, and directions ahead of hospital history. Keep one hospital location and one verified contact source (`src/data/hospital.json`). Serve English, Sinhala, and Tamil under `/en`, `/si`, and `/ta`, preserving the current route slug when switching language. Never carry form values or personal inputs across routes or query strings.

## 1. Local comparison and decisions • 2026-12-23

| Reference | Observed pattern | Nawinna decision |
|---|---|---|
| [Nawinna Medicare](https://nawinna.com/) | Multiple contact numbers, consultations, packages and rooms | Group secondary lines by purpose on Contact. Resolve emergency routing first (`FACT-03`, `FACT-04`) |
| [Lanka Hospitals](https://www.lankahospitals.com/) | Direct channelling, hotlines and online payment | Keep channel and call visible. Place payment separately under Visitor Information (`/visit`) |
| [Asiri Health](https://asirihealth.com/) | Services grouped by specialty across locations | Use six plain-language clinic groups. Skip multi-branch selector for single-site brief |
| [Durdans](https://www.durdans.com/international-patient-care/insurance-covers/) | Explains insurance steps for patients | Explain whom to contact and what to confirm locally. Verify Nawinna's own policy (`FACT-09`) |

These are structural references, not rankings. Use 100% original copy, tokens, and layouts. `docs/PROJECT_BRIEF.md` and `AGENTS.md` control scope.

## 2. Sitemap and localized route inventory

Static Astro build (`output: 'static'`). Root `/` renders a lightweight `noindex` language entry / static redirect to `/en/` with explicit links to `/en/`, `/si/`, and `/ta/`. Every content page is generated via `getStaticPaths` for `lang ∈ {'en', 'si', 'ta'}` (11 page types × 3 locales = 33 localized pages):

| Route (`/{lang}...`) | Brief requirement covered | Primary content & progressive enhancement | Tap budget from Home |
|---|---|---|---|
| `/{lang}/` | Home (Page 1) | Demo banner, sticky emergency strip, 4 quick actions (Channel a Doctor, Health Packages, Call, Directions), draft OPD & lab hours notice, services overview, 6 clinic groups, short about & contact block | 1 tap for Call / Directions |
| `/{lang}/doctors` | Find a Doctor (Page 2) | Labelled name search (case/whitespace normalization + typo suggestions without auto-select), specialty & weekday filters, polite live result count, clinician cards or `[PLACEHOLDER]` awaiting-roster state + verified contact fallback, link to `/{lang}/appointment?doctor=<id>` | 1 tap from Home; ≤ 3 taps to submit request |
| `/{lang}/appointment` | Appointment Request (Page 3) | Pre-selected doctor OR package summary (or selector if opened directly), inline form (`name`, `phone`, `targetId`, `preferredDate`), memory-only `src/lib/mockRequest.ts`, unconfirmed demo receipt, no-JS contact fallback | ≤ 3 navigation/submit taps (typing excluded) |
| `/{lang}/services` | Services (Page 4) | Six core units: OPD, Emergency Treatment Unit (ETU), Laboratory, Pharmacy, Dental, Endoscopy (colonoscopy & gastroscopy). Distinguishes department hours (`[PLACEHOLDER]` draft) from clinician sessions | 1–2 taps |
| `/{lang}/clinics` | Specialist Clinics (Page 5) | Six plain-language groups: Obstetrics & Gynaecology, Paediatrics, Cardiology, Medicine, Surgery, Dental. Links directly to filtered `/{lang}/doctors?specialty=<id>` | 1–2 taps |
| `/{lang}/packages` | Health Packages (Page 6) | Package cards showing LKR price, `validUntil`, inclusions, exclusions, 2-package side-by-side / stacked comparison, `[PLACEHOLDER]` awaiting-price-list state, link to `/{lang}/appointment?package=<id>` | 1 tap from Home; ≤ 3 taps to submit request |
| `/{lang}/visit` | Rooms, Facilities, Food & Insurance + Bill Payment (Page 7) | Rooms, visitor facilities, food & beverages, insurance checklist (`[PLACEHOLDER]` terms, zero coverage guarantees), and official payment gateway status control (`disabled` until `FACT-11` verified; zero card fields) | 1–2 taps |
| `/{lang}/about` | About (Page 8a) | Verified Maharagama location summary, core service scope, `[PLACEHOLDER]` institutional history and approved photography slot. Zero invented awards or testimonials | 1–2 taps |
| `/{lang}/faq` | FAQ (Page 8b) | Native `<details>` and `<summary>` grouped by visitor task (Emergency & Hours, Channelling, Packages, Visiting & Billing, Demo & Privacy) | 1–2 taps |
| `/{lang}/contact` | Contact & Directions (Page 8c) | Draft street address and entrance verification notice ahead of map, main phone (`+94 11 436 7636`, demo dialling disabled), secondary line purpose placeholders, text directions, disabled `[PLACEHOLDER]` map pin | 1 tap from Home Directions |
| `/{lang}/privacy` | Privacy Notice (Page 8d) | Explains minimal 4-field form scope, demo memory-only guarantee (zero network/storage), and `[PLACEHOLDER]` production recipient, controller, and retention schedule | 1–2 taps |

## 3. Component and module inventory

- **Layouts (`src/layouts/`):**
  - `BaseLayout.astro`: sets `<html lang={lang}>`, `<meta name="robots" content="noindex, nofollow">`, skip-to-content link, `DemoBanner`, sticky `EmergencyStrip` with scroll-padding compensation, `Header` (text wordmark, locale switcher preserving path, responsive nav), `<main id="main-content">`, and `Footer` repeating primary navigation.
- **Reusable components (`src/components/`):**
  - `DemoBanner.astro`: persistent `"Demo, not the official website"` notice + draft locale notice on `/si` and `/ta`.
  - `EmergencyStrip.astro`: sticky bar visible without scrolling at 360 px and 1280 px; renders live `tel:` only when `hospital.emergencyPhone.status === 'verified'`, otherwise an explicit unavailable/demo-disabled control with readable `+94 11 436 7636` draft text.
  - `ActionControl.astro`: enforces interaction contract—never emits a dead `#` link or spinner; renders labelled unavailable state when underlying record status is `missing`, `disputed`, or `expired`.
  - `QuickActions.astro`, `ServiceCard.astro`, `ClinicGroupCard.astro`, `StatusNotice.astro`.
  - `DoctorDirectory.astro`: static HTML list/empty state + lightweight client script for normalized search, specialty/day filter, typo hints, reset, and `aria-live="polite"` count announcements.
  - `PackageCatalog.astro`: static package cards/empty state + 2-item comparison table/stack + expired/missing-price suppression.
  - `AppointmentForm.astro`: visible `<label>`s, `autocomplete`, typeable ISO/local `<input type="date">` (plus clear format hint), `aria-describedby` inline field errors, focus-first-invalid behavior, double-submit lock, and `<noscript>` contact instructions.
- **Libraries (`src/lib/`):**
  - `data.ts` & `schema.ts`: strict TypeScript + build-time validation for all `src/data/*.json` and exact key parity across `src/data/i18n/{en,si,ta}.json`. Escapes all text through Astro template expressions (never `set:html` on data strings).
  - `colomboTime.ts`: computes current `Asia/Colombo` (`UTC+05:30`) date/time for `validUntil` expiry checks, date input validation, and next-valid-session sorting.
  - `mockRequest.ts`: single pure in-memory handler accepting `{ name, phone, selectionType: 'doctor' | 'package', targetId, preferredDate }`. Trims whitespace; validates Sri Lanka phone (`0XXXXXXXXX` or `+94XXXXXXXXX` after stripping spaces/hyphens), approved active `targetId`, and real calendar date `>= Colombo today`; returns typed field errors or unconfirmed simulated receipt (`"Demo only. Nothing was sent. Your appointment is not confirmed."`). Zero `fetch`, `localStorage`, `sessionStorage`, cookies, analytics, or console PII logging. Submit remains disabled until client JS attaches; `<form>` has no `action` GET fallback that leaks fields into URLs.

## 4. Data contracts and synthetic fixture isolation

Published content lives in `src/data/` and is validated during `npm run build`:

- `src/data/hospital.json`: `name`, `address`, `mainPhone`, `emergencyPhone`, `pin`, `email`, `gateway`—each carrying `{ value, status: 'verified' | 'draft' | 'disputed' | 'missing' | 'expired', evidenceRef, verifiedAt, reviewBy }`. Any status other than `'verified'` disables live external actions (`tel:`, `mailto:`, map pin, payment link).
- `src/data/services.json` & `src/data/clinics.json`: `{ id, titleKey, summaryKey, hoursKey, relatedIds, status, evidenceRef, reviewBy }`. Department hours are distinct from clinician sessions.
- `src/data/doctors.json`: `{ id, approvedDisplayName, specialtyId, aliases, sessions: [{ weekday, startLocal, endLocal, effectiveFrom, effectiveTo, exceptions }], status, evidenceRef, reviewBy }`. **Published file is `[]` until `FACT-07` is confirmed.**
- `src/data/packages.json`: `{ id, titleKey, inclusionsKey, exclusionsKey, amountLKR: number | null, validUntil, status, evidenceRef, reviewBy }`. Unknown prices use `null` (never `0`) and suppress booking/price claims. **Published file is `[]` until `FACT-08` is confirmed.**
- `src/data/facilities.json`, `src/data/faqs.json`, `src/data/insurance.json`: `{ id, category, titleKey, bodyKey, status, evidenceRef, reviewBy }`.
- `src/data/i18n/{en,si,ta}.json`: flat/nested dictionary with identical keys verified at build time; no raw HTML values permitted.
- **Synthetic fixture isolation (`tests/fixtures/`):** To test search, typo suggestions, session expiry/cancellations, package comparison, and appointment submission (`T3`–`T6`) without inventing published hospital data, clearly labelled synthetic fixtures (`SYNTHETIC-FIXTURE-*`) reside exclusively in `tests/fixtures/`. Default `npm run build` reads only `src/data/` (`dist/`). Test script `npm run build:fixtures` outputs to an isolated `dist-fixtures/` folder ignored by deployment/handover artifacts.

## 5. Delivery sequence (aligned with `scripts/swarm.mjs`)

1. **Phase 1 (`facts` → `lead`):** Reconcile verification register (`docs/FACTS.md`) and finalize route, data, fixture, and test plan (`docs/PLAN.md`). Pause for human approval.
2. **Phase 2 (`designer` → `language` → `builder`):** Finalize `docs/DESIGN.md` (states, 360 px/800 px breakpoints, contrast ≥ 4.5:1) and `docs/LANGUAGE.md` (EN/SI/TA key table & review status). Scaffold static Astro + strict TypeScript + Tailwind CSS, shared shell, and localized Home (`/{lang}/`). Verify 360 px fit, keyboard navigation, and `npm run build`.
3. **Phase 3 (`builder` × 3 sequential tickets):**
   - `3.1`: Doctor directory (`/{lang}/doctors`), appointment request (`/{lang}/appointment`), and `src/lib/mockRequest.ts`.
   - `3.2`: Health packages (`/{lang}/packages`), 2-package comparison, and package request wiring.
   - `3.3`: Remaining localized routes (`services`, `clinics`, `visit`, `about`, `faq`, `contact`, `privacy`) and complete build-time schema validation.
4. **Phase 4 (`tester`, `reviewer`, `language`, `facts` on frozen revision):** Execute `docs/TEST_REPORT.md` (`T1`–`T10`) against both published `dist/` and isolated `dist-fixtures/`, plus independent code/safety review (`docs/REVIEW.md`), translation audit, and factual register audit. Fix defects via builder and re-verify with original checker.
5. **Phase 5 (`builder` → `lead`):** Document verified setup, content editing, test commands, rollback procedure, and remaining `[PLACEHOLDER]` sign-offs in `README.md` and `docs/PROGRESS.md` for private demo handover.

## 6. Acceptance checks and open hospital questions

- **Acceptance matrix:** All ten scenarios (`T1`–`T10`) in `docs/TEST_REPORT.md` must be executed with real evidence across `/en`, `/si`, and `/ta`: clean build & zero console/link errors (`T1`), 360 px & 1280 px no-overflow + sticky emergency + `noindex` + demo banner (`T2`), ≤ 3 navigation/submit taps for core journeys (`T3`), doctor filter/typo/cancelled/expired states (`T4`), package compare/missing-price/expired states (`T5`), phone/Colombo-date/double-submit/unconfirmed receipt validation (`T6`), no-JS/320 px reflow/200% zoom/WCAG 2.2 AA keyboard & contrast (`T7`), zero network/storage leakage (`T8`), mobile Lighthouse ≥ 90 Performance and ≥ 95 Accessibility (`T9`), and register parity (`T10`).
- **Open hospital decisions (non-blocking for private demo build, blocking for public launch):** Tracked in `docs/FACTS.md` (`FACT-01`–`FACT-13`):
  1. Is `+94 11 436 7636` confirmed for 24/7 direct ETU emergency triage, or is there a dedicated emergency number (`FACT-03`, `FACT-04`)?
  2. What are the verified vehicle/pedestrian entrances and exact GPS coordinates for No. 416, Nawinna, Maharagama (`FACT-01`, `FACT-02`)?
  3. What are the department-head-approved hours for OPD, ETU, Laboratory, Pharmacy, Dental, and Endoscopy (`FACT-05`)?
  4. When will the Channelling Desk and Finance provide the approved doctor roster (`FACT-07`), package price list (`FACT-08`), payment gateway URL (`FACT-11`), appointment recipient workflow & privacy notice (`FACT-12`), official brand assets (`FACT-10`), visitor/insurance policies (`FACT-09`), and native Sinhala/Tamil sign-off (`FACT-13`)?
