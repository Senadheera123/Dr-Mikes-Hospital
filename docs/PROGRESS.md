# Decision log
Proposed plan and design supplied. No website implementation, phase acceptance or release approval recorded.
Append phase, revision, owner, outputs, test evidence, open risks, exact human decision and next ticket here. Do not include private details.

## Phase 1 • Plan & Verification Register (2026-12-23)
- **Phase:** 1 of 5 (Tickets `1.1 • facts`, `1.2 • lead`)
- **Deliverables revision:** `6440ea3` (log revision: `23ad770`, baseline kit: `f7fedc1`)
- **Owner:** `facts` (`1.1`), `lead` (`1.2`)
- **Outputs:**
  - `docs/FACTS.md`: Reconciled 13 hospital verification items (`FACT-01`–`FACT-13`) and 4 active conflicts (`CONFLICT-01`–`CONFLICT-04`) with source dates (`2026-12-23`), exact `src/data/` field mappings, verification owners, `reviewBy` cadences, and safe demo fallback rules.
  - `docs/PLAN.md`: Reconciled all 11 page types across `/en`, `/si`, and `/ta` (33 localized static routes + `/` entry), component/module inventory, build-time schema & key-parity validation, memory-only `src/lib/mockRequest.ts` contract, isolated synthetic test fixtures (`tests/fixtures/` → `dist-fixtures/` separate from `dist/`), `T1`–`T10` acceptance matrix, and open hospital questions.
- **Test evidence:** `node scripts/swarm.mjs check` passed (`7 profiles, 5 phases, required files present. No website tests executed.`). Node.js `v26.15.1` verified locally.
- **Open risks & launch blockers:** Emergency vs. switchboard call routing (`FACT-03`, `FACT-04`), entrance & GPS map pin (`FACT-01`, `FACT-02`), department-head-confirmed hours (`FACT-05`), clinician roster (`FACT-07`), package prices (`FACT-08`), payment gateway URL (`FACT-11`), appointment recipient & privacy notice (`FACT-12`), brand/visitor assets (`FACT-09`, `FACT-10`), and native Sinhala/Tamil clinical review (`FACT-13`).
- **Exact human decision:** `"ok start the building the project and use nwe folder inside the same folder for the building data"` (chat approval to proceed into Phase 2 using isolated subfolder `site/`).
- **Next ticket:** `2.1 • designer`

## Phase 2 • Design, Trilingual Key Table & Home Scaffold in `site/` (2026-12-23)
- **Phase:** 2 of 5 (Tickets `2.1 • designer`, `2.2 • language`, `2.3 • builder`)
- **Deliverables revision:** `7625ffc` (log revision: `357cc1f`)
- **Owner:** `designer` (`2.1`), `language` (`2.2`), `builder` (`2.3`)
- **Outputs:** `docs/DESIGN.md`, `docs/LANGUAGE.md`, and Astro + TypeScript + Tailwind CSS scaffold + Home page in `site/`.
- **Test evidence:** `cd site && npm run build` (`0 errors`, 4 pages in `227ms`) + 9/9 headless Chrome checks across `320px`, `360px`, `1280px` on `en`, `si`, `ta`.
- **Open risks:** Remaining 10 route types scheduled for Phase 3.
- **Exact human decision:** `"ok start phrase 3"` with two visual review notes applied at the start of Phase 3: (1) `"make perfect spacing"` on the 2×2 Quick Actions and OPD/laboratory hours block, and (2) `"in this part i think it must be in more user friedly"` on the mobile navigation header/menu.
- **Next ticket:** `3.1 • builder`

## Phase 3 • All Remaining Localized Pages, Mock Flow & UI Polish in `site/` (2026-12-23)
- **Phase:** 3 of 5 (Tickets `3.1 • builder`, `3.2 • builder`, `3.3 • builder`)
- **Frozen deliverables revision:** `ecbcb27`
- **Owner:** `builder`
- **Outputs:**
  - **UI refinements from Phase 2 review:** Upgraded `site/src/components/Header.astro` (symmetrical 3-column mobile language bar + friendly mobile drawer with explicit `✕ Close` button and full-width chevron rows) and `site/src/components/{QuickActions,HomeView}.astro` (equal-height cards, `20px` grid spacing, `24px` separation above OPD & laboratory hours callout).
  - **Ticket `3.1` (Doctor directory & Appointment Request):** Added `site/src/lib/colomboTime.ts` (`Asia/Colombo` calendar date validation & next-valid-session sorting), `site/src/lib/mockRequest.ts` (memory-only validator for Sri Lanka `0XXXXXXXXX`/`+94XXXXXXXXX` phone, Colombo today/future date, approved target ID, and unconfirmed receipt), `site/src/components/{DoctorDirectory,AppointmentForm}.astro`, and `site/src/pages/[lang]/{doctors,appointment}.astro`. Added isolated synthetic fixtures in `site/tests/fixtures/{doctors,packages}.fixture.json` wired solely to `npm run build:fixtures` (`dist-fixtures/`).
  - **Ticket `3.2` (Health Packages & 2-package comparison):** Added `site/src/components/PackageCatalog.astro` and `site/src/pages/[lang]/packages.astro` with expired-offer suppression, `null` unknown-price handling (never `0`), accessible 2-package comparison table, and `?package=<id>` request links.
  - **Ticket `3.3` (Remaining localized routes & action controls):** Added `site/src/components/ActionControl.astro` and `site/src/pages/[lang]/{services,clinics,visit,about,faq,contact,privacy}.astro` across `/en`, `/si`, and `/ta` (34 static pages total including `/`).
- **Test evidence:**
  - `cd site && npm run build`: **0 errors, 0 warnings, 0 hints** across 32 source files; **34 static pages** built into `site/dist/` in `299ms`.
  - `cd site && npm run build:fixtures`: **34 static fixture pages** built into `site/dist-fixtures/` in `360ms`.
  - Headless Google Chrome smoke check across all 33 localized published pages (`360px`) + fixture journeys (`1280px`): 33/33 HTTP 200, zero console/page errors, zero `360px` horizontal overflow, zero `SYNTHETIC` leakage into published `site/dist/`, zero live `tel:` links, zero card fields, verified typo suggestions (`"perara"` → `"Perera"`), verified expired doctor/package suppression, verified 2-package comparison table, and verified memory-only `mockRequest.ts` submission (`0` non-GET requests, `0` storage/cookie entries, exact unconfirmed outcome banner).
- **Open risks:** Full independent Phase 4 checks (`4.1 • tester` `T1`–`T10` including mobile Lighthouse, `4.2 • reviewer`, `4.3 • language`, `4.4 • facts`) remain pending on frozen revision `ecbcb27`. All 13 hospital sign-offs (`FACT-01`–`FACT-13`) remain required before any public launch.
- **Exact human decision:** `PENDING HUMAN APPROVAL FOR PHASE 3`
- **Next tickets (concurrent on frozen revision `ecbcb27` after Phase 3 approval):** `4.1 • tester`, `4.2 • reviewer`, `4.3 • language`, `4.4 • facts`

## Change request CR-1 • Branding, header/footer and chat icon (2026-12-23, after Phase 3)
- **Requested by the human (chat):** rename the hospital to "Dr Mikes Hospital"; remove all hospital phone numbers; replace the boxed header with a document-style header (title, intro paragraph, numbered sections); add a footer with Address, Quick Links, Email address and Find us on; add a chat icon in the bottom-right corner.
- **Revision:** `5effeb6` (supersedes frozen Phase 3 revision `ecbcb27`; **Phase 3 checks are invalidated and Phase 4 must run on `5effeb6` or later**).
- **Changes (site/ only):** hospital name in all three locales (si/ta transliterations are drafts); `mainPhone` and `emergencyPhone` removed from `hospital.json` and `schema.ts`; every hospital phone string removed from en/si/ta; "Call hospital" quick action became "Contact hospital" (links to Contact & Directions); emergency strip kept as a slim notice with no number; new `Header.astro`, `Footer.astro`, `ChatWidget.astro`.
- **Chat icon is a demo shortcut panel only.** It has no input and sends nothing, per AGENTS.md (no live messages, no data sent).
- **Footer content:** structure follows the human's pasted example, but the Lanka Hospitals address, email, phone numbers and links were NOT copied (they belong to another hospital). Our own draft address and `[PLACEHOLDER]` email and social profiles are shown. Careers and Media links were omitted because those pages do not exist.
- **Known conflicts with earlier documents (not edited):** `docs/PROJECT_BRIEF.md`, `docs/FACTS.md`, `docs/PLAN.md`, `AGENTS.md` and `README.md` still say "Nawinna Medicare Hospitals" and list +94 11 436 7636. The brief's "Call … 3 taps or fewer" and "Emergency: Call button" done-criteria cannot be met with no phone number; the human must confirm this trade-off. The address (No. 416, Nawinna, Maharagama) belongs to the old brief and needs confirmation for Dr Mikes Hospital.
- **Evidence:** `npm run build` 0 errors, 34 pages (and 34 fixture pages); Chrome scan of 66 page loads (33 routes x 360px/1280px): no phone number, `tel:` link or old name in any built page, no horizontal overflow, chat button 56px at bottom-right with an accessible name, panel opens on click and closes on Escape, no console errors.
- **Exact human decision:** `PENDING` (the human asked for the change in chat; Phase 3 approval is still pending).

## Change request CR-2 & Phase 4 Verification Run • Liquid Glass UI, DM Monogram & 3-Tier Hospital Header (2026-12-23)
- **Phase:** CR-2 implementation followed by Phase 4 verification (`4.1 • tester`, `4.2 • reviewer`, `4.3 • language`, `4.4 • facts`) requested by human (`"do Independent verification for this"`).
- **Frozen deliverables revision:** `45e52f7+cr2-63fe6266b8b3` (Git `HEAD` `45e52f7` + CR-2 working-tree SHA-256 manifest digest `63fe6266b8b3`).
- **Owner:** `builder` (CR-2), then `tester` / `reviewer` / `language` / `facts` / `lead` (Phase 4 run in single-session coordinator mode; `site/src/` held untouched during verification).
- **Outputs:**
  - **CR-2 (`site/` & `README.md`):** iOS-style Liquid Glass surface system (`site/src/styles/global.css`), custom SVG monogram & splash (`site/src/components/{MonogramLogo,LoadingSplash}.astro`, `site/public/favicon.svg`), 3-tier Liquid Glass hospital header (`site/src/components/Header.astro`) with `[PLACEHOLDER]` utility/contact/social/tagline slots and self-clearing in-memory Quick Site Search popover across `/en`, `/si`, and `/ta` (`275` keys per locale), plus updated placeholder list in `README.md`.
  - **Phase 4 verification artifacts:** `site/tests/phase4-verify.mjs`, `docs/TEST_REPORT.md`, and `docs/REVIEW.md`.
- **Test evidence (`node site/tests/phase4-verify.mjs` on Headless Chrome `159.0.8154.113`):**
  - **PASSED (`T1`–`T6`, `T8`, `T10`):** `npm run build` & `npm run build:fixtures` (`0` errors, `34` pages each); `68/68` `360px` & `1280px` renders (`0` console/page errors, `0` broken links/anchors, `0` overflow, sticky emergency visible above fold, `noindex`, demo banner); `33/33` `320px` reflow renders; `1–3` tap core journeys & header search/menu popovers; fixture doctor search/typo/cancelled/expired states; 2-package comparison & `null`-price protection; Sri Lanka phone & `Asia/Colombo` midnight date validation + unconfirmed demo outcome; `0` network/storage/cookie leaks; register parity.
  - **FAILED (`T7` — Must-fix defect `DEF-01` / `REV-01`):** Duplicate static SVG gradient IDs (`#dm-bg-grad`, `#dm-sheen`) in `MonogramLogo.astro` (rendered in both `LoadingSplash` and `Header`) cause the visible Header monogram squircle background to lose its dark-teal gradient fill (`RGB 238,249,247`) when `prefers-reduced-motion: reduce` sets `.dm-splash-overlay { display: none !important; }`.
  - **NOT RUN (`T9` — open gate):** Official `lighthouse` CLI is not installed locally and `npm` registry downloads are blocked by sandbox `E403` (Chromium CDP throttled mobile baselines recorded: `3` requests, `76.9–99.7 KB`, `FCP 180–412 ms`).
- **Open risks & findings held for correction:**
  1. **Must fix (`DEF-01` / `REV-01` → `builder`):** Namespace `<linearGradient>` IDs per `MonogramLogo.astro` instance and re-verify `T7`.
  2. **Should fix (`REV-02` → `builder`):** Localize or tag `lang="en"` on `"DR MIKES HOSPITAL · MONOGRAM"` in `LoadingSplash.astro:18`.
  3. **Human decisions required (`REV-03`, `REV-04`, `T9`):** Confirm `Dr Mikes Hospital` branding/address/phone-omission alignment across `docs/FACTS.md` & `docs/LANGUAGE.md`; confirm disposition of root `Dr Mike Hospital Monogram Logo.png`; run official mobile Lighthouse (`T9`) + manual screen-reader check before Phase 4 approval. All `FACT-01`–`FACT-13` launch blockers remain closed to public release.
- **Exact human decision:** `PENDING HUMAN REVIEW OF PHASE 4 FINDINGS & DEF-01 FIX AUTHORIZATION`
- **Next ticket:** `builder` defect fix for `DEF-01` (`MonogramLogo.astro`) & `REV-02` (`LoadingSplash.astro`), followed by `tester` `T7` recheck.

## Change request CR-3 & Retest • Confirmed Piliyandala Address/Google Maps Link, Bottom-Left Location Pill, Back-to-Top Button & `DEF-01` Fix (2026-12-23)
- **Requested by the human (chat):** Update and confirm hospital address as `QX9C+5XM, Ambalangoda-Palagama Rd, Piliyandala` (removing `"Draft — unconfirmed"` and replacing the old Nawinna Maharagama address across all 3 locales), link Google Maps URL `https://maps.app.goo.gl/49PbNKd7MVAAKrbg8` (no remote `<iframe>` embeds), display the location/Google Maps pill in the bottom-left corner, and add a `"Back to top"` button at the end of the footer. Also applied fixes for `DEF-01`/`REV-01` (`MonogramLogo.astro` unique `instanceId` gradient IDs) and `REV-02` (`LoadingSplash.astro` localized `splash.subtitle`).
- **Revision:** `45e52f7+cr3-2159ffbe2594` (`281` i18n keys in 3-way parity across `en`, `si`, `ta`).
- **Evidence:** `cd site && npm run build && npm run build:fixtures` (`0 errors, 0 warnings, 0 hints`, 34 pages each) + `node site/tests/phase4-verify.mjs` on Headless Chrome `159.0.8154.113`: **`T1`–`T8` and `T10` all PASS (`0` failures)**; `T9` official Lighthouse CLI remains `NOT RUN` offline (CDP Slow-4G mobile baselines recorded: `3` requests, `80.6–103.5 KB`, `FCP 184–424 ms`).
- **Exact human decision:** `PENDING` (awaiting human review in local preview at `http://127.0.0.1:4321/en`).

## Change request CR-3 & Retest • Confirmed Piliyandala Address/Google Maps Link, Bottom-Left Location Pill, Back-to-Top Button & `DEF-01` Fix (2026-12-23)
- **Requested by the human (chat):** Update and confirm hospital address as `QX9C+5XM, Ambalangoda-Palagama Rd, Piliyandala` (removing `"Draft — unconfirmed"` and replacing the old Nawinna Maharagama address across all 3 locales), link Google Maps URL `https://maps.app.goo.gl/49PbNKd7MVAAKrbg8` (no remote `<iframe>` embeds), display the location/Google Maps pill in the bottom-left corner, and add a `"Back to top"` button at the end of the footer. Also applied fixes for `DEF-01`/`REV-01` (`MonogramLogo.astro` unique `instanceId` gradient IDs) and `REV-02` (`LoadingSplash.astro` localized `splash.subtitle`).
- **Revision:** `45e52f7+cr3-2159ffbe2594` (`281` i18n keys in 3-way parity across `en`, `si`, `ta`).
- **Evidence:** `cd site && npm run build && npm run build:fixtures` (`0 errors, 0 warnings, 0 hints`, 34 pages each) + `node site/tests/phase4-verify.mjs` on Headless Chrome `159.0.8154.113`: **`T1`–`T8` and `T10` all PASS (`0` failures)**; `T9` official Lighthouse CLI remains `NOT RUN` offline (CDP Slow-4G mobile baselines recorded: `3` requests, `80.6–103.5 KB`, `FCP 184–424 ms`).
- **Exact human decision:** `PENDING` (awaiting human review in local preview at `http://127.0.0.1:4321/en`).
