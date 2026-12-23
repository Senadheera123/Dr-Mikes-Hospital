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
