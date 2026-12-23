# Decision log
Proposed plan and design supplied. No website implementation, phase acceptance or release approval recorded.
Append phase, revision, owner, outputs, test evidence, open risks, exact human decision and next ticket here. Do not include private details.

## Phase 1 • Plan & Verification Register (2026-12-23)
- **Phase:** 1 of 5 (Tickets `1.1 • facts`, `1.2 • lead`)
- **Deliverables revision:** `6440ea3` (baseline kit: `f7fedc1`)
- **Owner:** `facts` (`1.1`), `lead` (`1.2`)
- **Outputs:**
  - `docs/FACTS.md`: Reconciled 13 hospital verification items (`FACT-01`–`FACT-13`) and 4 active conflicts (`CONFLICT-01`–`CONFLICT-04`) with source dates (`2026-12-23`), exact `src/data/` field mappings, verification owners, `reviewBy` cadences, and safe demo fallback rules.
  - `docs/PLAN.md`: Reconciled all 11 page types across `/en`, `/si`, and `/ta` (33 localized static routes + `/` entry), component/module inventory, build-time schema & key-parity validation, memory-only `src/lib/mockRequest.ts` contract, isolated synthetic test fixtures (`tests/fixtures/` → `dist-fixtures/` separate from `dist/`), `T1`–`T10` acceptance matrix, and open hospital questions.
- **Test evidence:** `node scripts/swarm.mjs check` passed (`7 profiles, 5 phases, required files present. No website tests executed.`). Node.js `v26.15.1` verified locally.
- **Open risks & launch blockers:** Emergency vs. switchboard call routing (`FACT-03`, `FACT-04`), entrance & GPS map pin (`FACT-01`, `FACT-02`), department-head-confirmed hours (`FACT-05`), clinician roster (`FACT-07`), package prices (`FACT-08`), payment gateway URL (`FACT-11`), appointment recipient & privacy notice (`FACT-12`), brand/visitor assets (`FACT-09`, `FACT-10`), and native Sinhala/Tamil clinical review (`FACT-13`). None block Phase 2–4 static demo implementation because all unverified actions default to explicit disabled/`[PLACEHOLDER]` states.
- **Exact human decision:** `PENDING HUMAN APPROVAL` (awaiting `node scripts/swarm.mjs approve 1 <reviewed-revision> I-APPROVE`).
- **Next ticket (after Phase 1 approval):** `2.1 • designer • Finalize docs/DESIGN.md with all states, breakpoints and measured contrast.`
