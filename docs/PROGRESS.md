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
- **Exact human decision:** `"ok start the building the project and use nwe folder inside the same folder for the building data"` (chat approval to proceed into Phase 2 using isolated subfolder `site/` inside `/Users/prabathsenadheera/Downloads/Nawinna`; note `workflow.json` remains `[]` until human optionally runs `approve` CLI).
- **Next ticket:** `2.1 • designer`

## Phase 2 • Design, Trilingual Key Table & Home Scaffold in `site/` (2026-12-23)
- **Phase:** 2 of 5 (Tickets `2.1 • designer`, `2.2 • language`, `2.3 • builder`)
- **Deliverables revision:** `7625ffc`
- **Owner:** `designer` (`2.1`), `language` (`2.2`), `builder` (`2.3`)
- **Outputs:**
  - `docs/DESIGN.md`: Finalized colour tokens with measured WCAG 2.2 contrast ratios (all body/button pairs `6.87:1`–`13.09:1`; UI control border `4.64:1`; focus ring `4.83:1`/`13.09:1`), `320px`/`360px`/`800px` breakpoints, Sinhala/Tamil `1.7` line-height rule, component states, and 11-route responsive layout map.
  - `docs/LANGUAGE.md`: Documented proposed `en` / `si` / `ta` key table, Arabic-numeral preservation, build-time key-parity enforcement, and native clinical review gaps (`FACT-13`).
  - `site/` (Astro `7.5.3` + strict TypeScript + Tailwind CSS `4.3.5` + Zod `4.6.7`): Scaffolded static build config, `public/robots.txt`, `public/favicon.svg`, validated JSON data contracts (`site/src/data/*.json` with empty `doctors.json`/`packages.json` and identical `en`/`si`/`ta` keys), shared shell (`BaseLayout`, `DemoBanner`, sticky `EmergencyStrip`, responsive `Header` with declarative mobile popover menu & locale switcher, `Footer`), and localized Home (`/` and `/{en,si,ta}/`).
- **Test evidence:**
  - `cd site && npm run build` (`astro check && astro build`): **0 errors, 0 warnings, 0 hints**; built `/index.html`, `/en/index.html`, `/si/index.html`, and `/ta/index.html` in `227ms`.
  - Headless Google Chrome verification across `320x720`, `360x780`, and `1280x900` for `/en`, `/si`, and `/ta` (9/9 passed): zero console/page errors, `<meta name="robots" content="noindex, nofollow">` verified, zero horizontal overflow (`scrollWidth === innerWidth`), sticky emergency strip visible before scroll and pinned at `top: 0` on scroll with zero live `tel:` links, all tested interactive controls `>= 48px` height, and keyboard `Tab` + `Enter` on skip link focuses `<h1 id="page-title">`.
- **Open risks:** Secondary routes (`/doctors`, `/appointment`, `/packages`, `/services`, `/clinics`, `/visit`, `/about`, `/faq`, `/contact`, `/privacy`) linked from Home/Header/Footer are scheduled for Phase 3 (`3.1`–`3.3`). Hospital factual blockers (`FACT-01`–`FACT-13`) remain safely disabled/`[PLACEHOLDER]`.
- **Exact human decision:** `PENDING HUMAN APPROVAL FOR PHASE 2`
- **Next ticket (after Phase 2 approval):** `3.1 • builder • Implement doctor directory and appointment flow in src/ using the mock handler. Build and report.`
